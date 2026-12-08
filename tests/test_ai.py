import json

import pytest

from tb import ai


def _payload(obj):
    return {"candidates": [{"content": {"parts": [{"text": json.dumps(obj) if not isinstance(obj, str) else obj}]}}]}


def test_parse_and_normalize():
    wine = ai.parse_response(_payload({
        "name": "Barolo Cannubi", "producer": "Brezza", "vintage": "2016", "type": "Rosso",
        "region": "Barolo DOCG", "country": "Italia", "grape": "Nebbiolo", "alcohol": "14,5",
        "drink_from": 2034, "drink_until": "2022", "description": "Elegante.",
        "food_pairings": ["brasato", "tartufo"], "extra": "ignored", "producer_note": None,
    }))
    assert wine["vintage"] == 2016 and wine["type"] == "red"
    assert (wine["drink_from"], wine["drink_until"]) == (2022, 2034)
    assert wine["alcohol"] == "14,5%" and wine["food_pairings"] == "brasato, tartufo"
    assert "extra" not in wine


def test_parse_fenced_json_and_types():
    text = '```json\n{"name": "Franciacorta", "type": "spumante", "vintage": null}\n```'
    wine = ai.parse_response(_payload(text))
    assert wine == {"name": "Franciacorta", "type": "sparkling"}


def test_empty_answer_is_a_readable_error():
    with pytest.raises(ai.AIError):
        ai.parse_response({"promptFeedback": {"blockReason": "SAFETY"}})


def test_prompts_mention_fields():
    assert '"drink_until"' in ai.label_prompt()
    assert "controetichetta" in ai.label_prompt(back_only=True) and "controetichetta" not in ai.label_prompt()
    assert "Barolo" in ai.fill_prompt({"name": "Barolo", "notes": "x"})


def test_choose_model_prefers_newest_stable_flash():
    gen = ["generateContent"]
    models = [
        {"name": "models/gemini-2.5-flash", "supportedGenerationMethods": gen},
        {"name": "models/gemini-3.6-flash", "supportedGenerationMethods": gen},
        {"name": "models/gemini-3.8-flash-preview", "supportedGenerationMethods": gen},
        {"name": "models/gemini-3.5-flash-lite", "supportedGenerationMethods": gen},
        {"name": "models/gemini-3.8-flash-tts", "supportedGenerationMethods": gen},
        {"name": "models/gemini-3.1-flash-image", "supportedGenerationMethods": gen},
        {"name": "models/gemini-embedding-2", "supportedGenerationMethods": ["embedContent"]},
        {"name": "models/gemini-flash-latest", "supportedGenerationMethods": gen},
    ]
    assert ai.choose_model(models) == "gemini-3.6-flash"
    assert ai.choose_model(models, lite=True) == "gemini-3.5-flash-lite"
    assert ai.choose_model([]) is None


def test_parse_pairing_checks_ids():
    out = ai.parse_pairing(_payload({"picks": [{"id": 1, "reason": "Tannino e grasso"}, {"id": 9}, {"id": "1"},
                                               {"id": "0", "reason": "ok"}], "advice": "Decanta 1 ora"}), 2)
    assert out == {"picks": [{"index": 1, "reason": "Tannino e grasso"}, {"index": 0, "reason": "ok"}],
                   "advice": "Decanta 1 ora"}


def test_pairing_prompt_lists_wines():
    prompt = ai.pairing_prompt("brasato", [{"name": "Barolo", "vintage": 2016, "producer": "X", "type": "red",
                                            "grape": "", "region": "", "food_pairings": "brasato",
                                            "status": "closing", "bottles": 2}])
    assert "brasato" in prompt and "da bere presto" in prompt and '"id": 0' in prompt


def test_parse_menu():
    out = ai.parse_menu(_payload({"courses": [{"n": 1, "id": 0, "reason": "ok"}, {"n": 0, "id": None},
                                              {"n": 7, "id": 1}], "one": {"id": "1", "reason": "tutto"},
                                  "advice": "Apri prima il bianco"}), 2, 2)
    assert out["courses"] == [{"index": None, "reason": ""}, {"index": 0, "reason": "ok"}]
    assert out["one"] == {"index": 1, "reason": "tutto"} and out["advice"] == "Apri prima il bianco"
    assert ai.parse_menu(_payload({"courses": []}), 1, 1)["one"] is None
    prompt = ai.menu_prompt(["Crudi", "Brasato"], [{"name": "Barolo", "vintage": 2016, "producer": "", "type": "red",
                            "grape": "", "region": "", "food_pairings": "", "status": "ready", "bottles": 1,
                            "rating": 4.5}])
    assert "Brasato" in prompt and "4.5/5" in prompt


def test_model_retired_messages():
    assert ai.model_retired("This model models/gemini-2.5-flash is no longer available to new users. "
                            "Please update your code to use models/gemini-3.8-flash")
    assert ai.model_retired("models/gemini-1.5-flash is not found for API version v1beta")
    assert not ai.model_retired("API key not valid. Please pass a valid API key.")
    assert not ai.model_retired("Resource has been exhausted (e.g. check quota).")


def test_thinking_config():
    assert ai.thinking_config("gemini-flash-latest") == {"thinkingLevel": "low"}
    assert ai.thinking_config("gemini-3.8-flash") == {"thinkingLevel": "low"}
    assert ai.thinking_config("gemini-flash-lite-latest") is None
    assert ai.thinking_config("gemini-3.5-flash-lite") is None
    assert ai.thinking_config("gemini-2.5-flash") is None


def test_quota_message_tells_minute_from_day():
    day = {"error": {"details": [{"@type": "type.googleapis.com/google.rpc.QuotaFailure",
                                  "violations": [{"quotaId": "GenerateRequestsPerDayPerProjectPerModel-FreeTier"}]},
                                 {"@type": "type.googleapis.com/google.rpc.RetryInfo", "retryDelay": "40s"}]}}
    minute = {"error": {"details": [{"violations": [{"quotaId": "GenerateRequestsPerMinutePerProjectPerModel-FreeTier"}]},
                                    {"retryDelay": "33s"}]}}
    assert "giornaliero" in ai.quota_message(day)
    assert "33 secondi" in ai.quota_message(minute)
    assert "un minuto" in ai.quota_message({})


class _Resp:
    def __init__(self, status, payload):
        self.status, self._payload = status, payload

    async def json(self, content_type=None):
        return self._payload

    async def __aenter__(self):
        return self

    async def __aexit__(self, *exc):
        return False


class _Session:
    """Answers each POST with the next canned (status, payload); records the bodies."""

    def __init__(self, *answers):
        self.answers, self.bodies = list(answers), []

    def post(self, url, json=None, headers=None, timeout=None):
        self.bodies.append(json)
        return _Resp(*self.answers.pop(0))


def _fake_aiohttp(monkeypatch):
    import sys
    import types

    mod = types.SimpleNamespace(ClientTimeout=lambda total=None: None, ClientError=type("ClientError", (Exception,), {}))
    monkeypatch.setitem(sys.modules, "aiohttp", mod)


def _answer(text, chunks=None):
    cand = {"content": {"parts": [{"text": text}]}}
    if chunks:
        cand["groundingMetadata"] = {"groundingChunks": [{"web": {"title": t, "uri": "https://x"}} for t in chunks]}
    return {"candidates": [cand]}


def test_search_fills_the_window_from_the_web(monkeypatch):
    import asyncio

    _fake_aiohttp(monkeypatch)
    text = 'Ecco i dati:\n```json\n{"name": "Barolo", "vintage": 2016, "drink_from": 2024, "drink_until": 2040}\n```'
    session = _Session((200, _answer(text, ["produttore.it", "gamberorosso.it", "produttore.it"])))
    wine = asyncio.run(ai.async_generate(session, "k", "gemini-flash-lite-latest", ai.fill_prompt({"name": "Barolo"}, search=True),
                                         search=True))
    body = session.bodies[0]
    assert body["tools"] == [{"google_search": {}}] and "responseMimeType" not in body["generationConfig"]
    assert wine["drink_until"] == 2040 and wine["_sources"] == ["produttore.it", "gamberorosso.it"]


def test_search_refused_falls_back_to_a_plain_request(monkeypatch):
    import asyncio

    _fake_aiohttp(monkeypatch)
    refused = (429, {"error": {"message": "quota"}})
    session = _Session(refused, (200, _answer('{"name": "Barolo", "drink_from": 2025, "drink_until": 2035}')))
    wine = asyncio.run(ai.async_generate(session, "k", "gemini-flash-lite-latest", ai.label_prompt(search=True), ["x"],
                                         search=True))
    assert len(session.bodies) == 2 and "tools" not in session.bodies[1]
    assert session.bodies[1]["generationConfig"]["responseMimeType"] == "application/json"
    assert ai.SEARCH_HINT not in session.bodies[1]["contents"][0]["parts"][-1]["text"]
    assert wine["name"] == "Barolo" and "_sources" not in wine
