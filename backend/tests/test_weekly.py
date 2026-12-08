"""Friday job: Gemini writes the Weekly WIVVI Question, saved as a Buttondown draft."""

import json

import httpx
import pytest
from fastapi.testclient import TestClient

from app.config import Settings
from app.main import create_app
from conftest import GEMINI_SERVER_KEY, FakeButtondown

TOKEN = "weekly_job_token_0123456789"
BD_KEY = "bd_key_0123456789"
GOOD = {"question": "Do city lights change how moths pollinate night-blooming flowers?",
        "whyItMatters": "Artificial light may alter moth activity, which could reduce pollination; the size of any effect is uncertain.",
        "title": "Do city lights confuse moths?"}


def build(replies, *, token=TOKEN, bd_key=BD_KEY, existing=None):
    bd = FakeButtondown(BD_KEY)
    bd.existing = existing or []
    prompts = []
    queue = list(replies)

    def handler(request: httpx.Request) -> httpx.Response:
        if request.url.host == "api.buttondown.com":
            return bd.handler(request)
        prompts.append(json.loads(request.content)["contents"][0]["parts"][0]["text"])
        reply = queue.pop(0) if queue else GOOD
        return httpx.Response(200, json={"candidates": [{"content": {"parts": [{"text": json.dumps(reply)}]}}]})

    settings = Settings(gemini_api_key=GEMINI_SERVER_KEY, weekly_job_token=token, buttondown_api_key=bd_key)
    app = create_app(settings, http=httpx.AsyncClient(transport=httpx.MockTransport(handler)))
    return TestClient(app, base_url="https://testserver"), bd, prompts


def post(client, token=TOKEN):
    return client.post("/api/weekly/draft", headers={"Authorization": f"Bearer {token}"})


def test_creates_a_draft_never_sends():
    client, bd, prompts = build([GOOD])
    with client:
        r = post(client)
    assert r.status_code == 200, r.text
    assert r.json()["subject"] == "This Week's WIVVI Question: Do city lights confuse moths?"
    [draft] = bd.created
    assert draft["status"] == "draft"
    assert "## This week's question" in draft["body"] and GOOD["question"] in draft["body"]
    assert "https://www.wivvi.org/discover?q=Do%20city%20lights" in draft["body"]
    assert "Previously used Weekly WIVVI Questions" in prompts[0]


@pytest.mark.parametrize("token", ["", "wrong"])
def test_requires_the_job_token(token):
    client, bd, _ = build([GOOD])
    with client:
        assert post(client, token).status_code == 403
    assert bd.created == []


def test_rejects_repeats_and_overlong_then_retries():
    long_q = dict(GOOD, question=" ".join(["word"] * 40))
    repeat = dict(GOOD, question="Do city lights change how moths pollinate night-blooming flowers?")
    client, bd, prompts = build([long_q, repeat, dict(GOOD, question="Does river noise affect how frogs choose mates?")],
                                existing=[{"subject": "x", "body": "## This week's question\n\n" + repeat["question"] + "\n\n"}])
    with client:
        r = post(client)
    assert r.status_code == 200, r.text
    assert len(prompts) == 3 and "frogs" in bd.created[0]["body"]


def test_nothing_saved_when_every_attempt_fails():
    empty = {"question": "", "whyItMatters": "", "title": ""}
    client, bd, _ = build([empty, empty, empty])
    with client:
        r = post(client)
    assert r.status_code == 502 and bd.created == []


def test_old_wix_questions_are_in_the_history():
    client, _, prompts = build([GOOD])
    with client:
        post(client)
    assert "dolphins" in prompts[0]


def test_missing_buttondown_key():
    client, bd, _ = build([GOOD], bd_key=None)
    with client:
        r = post(client)
    assert r.status_code == 503 and r.json()["error"]["code"] == "buttondown_missing"
