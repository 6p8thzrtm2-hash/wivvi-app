"""POST /api/weekly/draft — called by the Friday scheduled task."""

from __future__ import annotations

import hmac

from fastapi import APIRouter, Depends, Request

from ..deps import Services, services
from ..errors import RippleError
from ..security import Secret
from ..weekly import WeeklyQuestion, build_body, seed_history

router = APIRouter(prefix="/api/weekly", tags=["weekly"])


def _check_token(request: Request, svc: Services) -> None:
    expected = svc.settings.weekly_job_token or ""
    given = request.headers.get("authorization", "").removeprefix("Bearer ").strip()
    if not expected or not given or not hmac.compare_digest(given.encode(), expected.encode()):
        raise RippleError("Not allowed.", code="forbidden", status_code=403)


@router.post("/draft")
async def create_weekly_draft(request: Request, svc: Services = Depends(services)) -> dict:
    _check_token(request, svc)
    if not svc.settings.buttondown_api_key:
        raise RippleError("BUTTONDOWN_API_KEY is not set on the server.", code="buttondown_missing", status_code=503)
    gemini = svc.server_gemini_key()
    if gemini is None:
        raise RippleError("GEMINI_API_KEY is not set on the server.", code="ai_missing", status_code=503)
    key = Secret(svc.settings.buttondown_api_key)
    weekly = WeeklyQuestion(svc.http, svc.gemini, base_url=svc.settings.buttondown_api_base)
    history = await weekly.recent_subjects_and_questions(key) + seed_history()
    item = await weekly.generate(gemini, history)
    subject = f"This Week's WIVVI Question: {item['title']}"
    draft = await weekly.create_draft(key, subject, build_body(item["question"], item["whyItMatters"], svc.settings.public_site_url))
    return {"status": "draft_created", "subject": subject, "question": item["question"], "id": draft.get("id")}
