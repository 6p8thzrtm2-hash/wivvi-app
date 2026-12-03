"""Free daily searches on the site owner's shared SerpApi key."""

from conftest import KEY_A, connect, make_app, make_client

EVENT = {"event": "Natural gas prices are increasing."}

SHARED = "shared_owner_key_0123456789abcdef"


def shared_client(upstream, **overrides):
    upstream.valid_serp_keys[SHARED] = "Owner plan"
    app = make_app(upstream, shared_serpapi_key=SHARED, shared_daily_per_visitor=2, shared_daily_total=3, **overrides)
    return make_client(app)


def test_status_reports_shared_allowance(upstream):
    with shared_client(upstream) as client:
        shared = client.get("/api/auth/serpapi/status").json()["shared"]
        assert shared == {"available": True, "remaining_today": 2, "daily_limit": 2}


def test_status_without_shared_key(client):
    assert client.get("/api/auth/serpapi/status").json()["shared"]["available"] is False


def test_visitor_without_key_uses_shared_key_and_allowance(upstream):
    with shared_client(upstream) as client:
        r = client.post("/api/discover", json=EVENT)
        assert r.status_code == 200, r.text
        searches = [q for q in upstream.serp_requests if q["path"] == "/search.json"]
        assert searches and all(q["params"]["api_key"] == SHARED for q in searches)
        assert client.get("/api/auth/serpapi/status").json()["shared"]["remaining_today"] == 1
        assert client.post("/api/discover", json=EVENT).status_code == 200
        r = client.post("/api/discover", json=EVENT)
        assert r.status_code == 429 and r.json()["error"]["code"] == "shared_quota_visitor"


def test_site_wide_cap(upstream):
    with shared_client(upstream) as client:
        for ip in ("1.1.1.1", "2.2.2.2", "3.3.3.3"):
            assert client.post("/api/discover", json=EVENT, headers={"cf-connecting-ip": ip}).status_code == 200
        r = client.post("/api/discover", json=EVENT, headers={"cf-connecting-ip": "4.4.4.4"})
        assert r.status_code == 429 and r.json()["error"]["code"] == "shared_quota_site"


def test_connected_visitor_uses_own_key_not_allowance(upstream):
    with shared_client(upstream) as client:
        connect(client)
        upstream.serp_requests.clear()
        assert client.post("/api/discover", json=EVENT).status_code == 200
        searches = [q for q in upstream.serp_requests if q["path"] == "/search.json"]
        assert searches and all(q["params"]["api_key"] == KEY_A for q in searches)
        assert client.get("/api/auth/serpapi/status").json()["shared"]["remaining_today"] == 2


def test_shared_key_never_sent_to_gemini(upstream):
    with shared_client(upstream) as client:
        client.post("/api/discover", json=EVENT)
        assert upstream.gemini_requests and not any(SHARED in str(r) for r in upstream.gemini_requests)
