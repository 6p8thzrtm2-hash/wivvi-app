"""Daily allowance for searches that use the site owner's shared SerpApi key.

Visitors without their own key can run a few live discoveries a day on the
shared key. Two limits apply, both resetting at midnight Pacific time:

* a per-visitor limit (keyed by a hash of the visitor's IP address), and
* a site-wide limit, so the owner's SerpApi credits can never be drained.

Counts live in memory, so a server restart resets them. The site-wide cap and
SerpApi's own plan limit are the backstops for that.
"""

from __future__ import annotations

import hashlib
import threading
from datetime import datetime
from typing import Callable
from zoneinfo import ZoneInfo

from .errors import RippleError

PACIFIC = ZoneInfo("America/Los_Angeles")


class SharedQuotaExhausted(RippleError):
    status_code = 429
    retryable = False

    def __init__(self, message: str, code: str):
        super().__init__(message, code=code, status_code=429)


class SharedQuota:
    def __init__(self, per_visitor: int, total: int,
                 today: Callable[[], str] = lambda: datetime.now(PACIFIC).date().isoformat()):
        self.per_visitor = max(0, per_visitor)
        self.total = max(0, total)
        self._today = today
        self._day = ""
        self._visitors: dict[str, int] = {}
        self._used = 0
        self._lock = threading.Lock()

    @staticmethod
    def visitor_key(ip: str) -> str:
        return hashlib.sha256(("wivvi-quota:" + ip).encode()).hexdigest()[:24]

    def _roll(self) -> None:
        day = self._today()
        if day != self._day:
            self._day, self._visitors, self._used = day, {}, 0

    def remaining(self, ip: str) -> int:
        with self._lock:
            self._roll()
            mine = self.per_visitor - self._visitors.get(self.visitor_key(ip), 0)
            return max(0, min(mine, self.total - self._used))

    def take(self, ip: str) -> int:
        """Use one search; returns how many remain today. Raises when none are left."""
        with self._lock:
            self._roll()
            key = self.visitor_key(ip)
            if self._used >= self.total:
                raise SharedQuotaExhausted(
                    "Today's free searches on WIVVI have all been used. They reset at midnight Pacific time, "
                    "or you can connect your own free SerpApi key.", "shared_quota_site")
            if self._visitors.get(key, 0) >= self.per_visitor:
                raise SharedQuotaExhausted(
                    f"You've used your {self.per_visitor} free searches for today. They reset at midnight "
                    "Pacific time, or you can connect your own free SerpApi key.", "shared_quota_visitor")
            self._visitors[key] = self._visitors.get(key, 0) + 1
            self._used += 1
            if len(self._visitors) > 50_000:
                self._visitors.clear()
            return max(0, min(self.per_visitor - self._visitors[key], self.total - self._used))

    def refund(self, ip: str) -> None:
        """Give a search back when it failed before using any credits."""
        with self._lock:
            key = self.visitor_key(ip)
            if self._visitors.get(key, 0) > 0:
                self._visitors[key] -= 1
                self._used = max(0, self._used - 1)
