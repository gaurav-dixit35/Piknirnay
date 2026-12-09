# PikNirnay API foundation

This FastAPI service currently provides health and version discovery only. It does not return crop recommendations or connect to a database. No sample numbers are exposed as production advice.

```powershell
cd backend
py -m venv .venv
.venv\Scripts\Activate.ps1
py -m pip install -r requirements.txt
Copy-Item .env.example .env
py -m uvicorn app.main:app --reload --port 8000
```

OpenAPI is available at `/docs`; health check is `/healthz`. Do not add secrets to `.env.example` or commit a populated `.env`.
