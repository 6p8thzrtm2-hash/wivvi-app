"""Discovery endpoints. Both run the real pipeline with the caller's own
session credentials; /stream emits NDJSON progress events."""

from __future__ import annotations

import asyncio
import json
import logging

from fastapi import APIRouter, Depends, Request
from fastapi.responses import StreamingResponse

from ..deps import (Services, current_session, resolve_credentials, rate_key, require_client_header, services,
                    session_id, visitor_ip)
from ..discovery import Credentials
from ..errors import AIProviderMissing, RippleError, SerpApiInvalidKey
from ..models import DiscoverRequest, DiscoveryResponse

router = APIRouter(prefix="/api", tags=["discovery"])
logger = logging.getLogger("ripple.discovery")


def _prepare(request: Request, svc: Services):
    """Returns (session id or None, credentials, shared-visitor ip or None).

    Visitors who connected their own key always use it. Otherwise, if the owner
    set a shared key, the visitor uses one of today's free searches on it."""
    shared_key = svc.shared_serpapi_key()
    if session_id(request) or shared_key is None:
        sid, data = current_session(request)
        svc.discovery_limiter.check(rate_key(sid))
        return sid, resolve_credentials(svc, data), None
    gemini = svc.server_gemini_key()
    if gemini is None:
        raise AIProviderMissing()
    ip = visitor_ip(request)
    svc.discovery_limiter.check("shared:" + svc.shared_quota.visitor_key(ip))
    svc.shared_quota.take(ip)
    return None, Credentials(serpapi_key=shared_key, gemini_key=gemini), ip


@router.post("/discover", response_model=DiscoveryResponse,
             dependencies=[Depends(require_client_header)])
async def discover(body: DiscoverRequest, request: Request,
                   svc: Services = Depends(services)) -> DiscoveryResponse:
    sid, creds, _ = _prepare(request, svc)
    try:
        return await svc.engine.run(body.event, creds)
    except SerpApiInvalidKey:
        if sid:
            svc.store.revoke(sid)  # the stored key no longer works; force reconnect
        raise


@router.post("/discover/stream", dependencies=[Depends(require_client_header)])
async def discover_stream(body: DiscoverRequest, request: Request,
                          svc: Services = Depends(services)) -> StreamingResponse:
    sid, creds, shared_ip = _prepare(request, svc)  # auth/quota errors are returned before streaming
    queue: asyncio.Queue = asyncio.Queue()

    async def progress(stage: str, message: str, detail: dict | None = None) -> None:
        await queue.put({"type": "progress", "stage": stage, "message": message, **(detail or {})})

    async def worker() -> None:
        try:
            result = await svc.engine.run(body.event, creds, progress)
            await queue.put({"type": "result", "data": result.model_dump()})
        except RippleError as exc:
            if isinstance(exc, SerpApiInvalidKey) and sid:
                svc.store.revoke(sid)
            if isinstance(exc, SerpApiInvalidKey) and shared_ip:
                logger.error("The shared SerpApi key was rejected; check SHARED_SERPAPI_KEY")
            await queue.put({"type": "error", **exc.to_dict()})
        except Exception:
            logger.exception("Discovery failed")
            await queue.put({"type": "error", **RippleError().to_dict()})
        finally:
            await queue.put(None)

    async def events():
        task = asyncio.create_task(worker())
        try:
            while True:
                item = await queue.get()
                if item is None:
                    break
                yield json.dumps(item) + "\n"
        finally:
            if not task.done():
                task.cancel()

    return StreamingResponse(events(), media_type="application/x-ndjson",
                             headers={"Cache-Control": "no-store", "X-Accel-Buffering": "no"})
