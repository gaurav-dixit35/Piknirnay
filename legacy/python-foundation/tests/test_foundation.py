from app.main import api_index, app, health_check


def test_health_check_reports_configured_environment():
    result = health_check()
    assert result["status"] == "ok"
    assert result["environment"]


def test_api_index_does_not_claim_advice_is_implemented():
    result = api_index()
    assert result["api_version"] == "v1"
    assert result["advice_status"] == "not_implemented"


def test_openapi_exposes_only_foundation_routes():
    schema = app.openapi()
    assert "/healthz" in schema["paths"]
    assert "/api/v1" in schema["paths"]
    assert "/api/v1/advice" not in schema["paths"]
