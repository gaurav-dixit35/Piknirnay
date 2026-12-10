# API contract

The Vercel app exposes same-origin Next.js Route Handlers under `/api/v1/`. Server routes validate request bodies, verify bearer access tokens with Supabase Auth, and use the caller-scoped Supabase client. Postgres RLS remains the authorization boundary. Responses use `{ data }` on success and `{ error: { code, message } }` on failure. Authenticated responses are `Cache-Control: no-store`.

| Method | Path | Auth | Behavior |
|---|---|---|---|
| `GET` | `/api/v1/health` | No | Calls `backend_health()` in Postgres; returns ready/not-configured/not-ready without exposing provider errors. |
| `GET` | `/api/v1/me` | Bearer | Verifies caller and returns only that caller's profile and database-assigned roles. |
| `GET` | `/api/v1/profile` | Bearer | Reads the signed-in caller's profile. |
| `PUT` | `/api/v1/profile` | Bearer | Validates `FarmProfileSchema`; updates only the caller's farm profile. JSON body limit: 16 KiB. |
| `GET` | `/api/v1/expert-cases` | Bearer | Returns rows allowed to that farmer, expert, or admin by RLS; capped to the latest 100. |
| `POST` | `/api/v1/expert-cases` | Bearer farmer | Validates category, 4–500 character message, and UUID idempotency key; inserts a submitted case, or returns the existing case for a repeated key. JSON body limit: 8 KiB; database enforces a starter limit of 10 new cases per farmer per hour. |
| `PUT` | `/api/v1/expert-cases/{caseId}` | Bearer admin | Assigns an open case to a user who has the database-assigned `expert` role. Body: `{ "assignedExpertId": "<uuid>" }`. |
| `PATCH` | `/api/v1/expert-cases/{caseId}` | Bearer assigned expert | Marks an assigned case answered with a validated reply, or closes it. A reply is mandatory for `answered`. |

## Data access and setup

The client-facing helper is `src/lib/backend/api-client.ts`; Supabase auth is initialized in `src/lib/backend/browser-client.ts`. The server verifies the Supabase JWT before using it to access Postgres. The server never trusts client-provided `user_id` or role values. The only public credential is the Supabase publishable key; no service-role key is required or accepted in this setup.

The migrations in `backend/supabase/migrations/` create profiles, roles, expert cases, audit events, market observations, sowing windows, fertilizer topics, constraints, triggers, validity rules, expert assignment/reply operations, and RLS/grants. Public rows are restricted to published prices and reviewed sowing/fertilizer content. No source records or seed/demo rows are loaded. Setup and first-admin bootstrap are documented in [BACKEND_SETUP.md](BACKEND_SETUP.md).

Server implementation lives under `backend/`. The files under `app/api/v1/` are thin Next.js route adapters required by the App Router; they forward requests to the backend handlers.

The local adapter remains the guest/device storage path. Signed-in profile and expert-case workflows call these remote endpoints only after per-account cloud-sync consent. Account-synced rows are not copied into the shared guest profile/case storage. Existing local profile upload is a separate user action, and local question drafts are not migrated automatically. Price ingestion and live source adapters belong to Phase 2; reviewed crop calendars to Phase 3; reviewed fertilizer content to Phase 4. The old FastAPI scaffold is not active.

The fertilizer topic contract and future database-row mapper are in `backend/fertilizer/contracts.ts`. The current UI still reads the local topic catalogue; Supabase publishing and reviewer workflows are not connected.
