# Architecture

```text
Next.js App Router on Vercel (current region: bom1)
  UI → src/lib/api/ → device-local guest mode; after sign-in + opt-in, profile/expert cases use same-origin Route Handlers
  Next.js Route Handlers /api/v1/* → Supabase Auth token verification → caller-scoped Supabase client
    → Postgres RLS → profiles, roles, expert cases, audit events, reviewed data tables
  Pure TypeScript crop engine + worker: primitives exist; not connected to recommendations
```

## Backend boundary

Server-side implementation and migrations are grouped under `backend/`. Protected routes require a Supabase access token. The server verifies each token with Supabase Auth and uses the publishable key with that user's bearer token, so database access is subject to row-level security. No service-role key is used by the application. The account, farm-profile, and farmer question screens use the same-origin authenticated client after per-account opt-in. `WorkspaceGate` also checks database-assigned roles before showing the expert/admin workspaces when the backend is configured. Next.js requires route entrypoints under `app/api/`; those files only delegate into `backend/api/`.

The migration at `backend/supabase/migrations/` enables RLS on every table in the public schema and grants only required operations. User role records are created as `farmer` by an auth trigger and cannot be modified through the public API. Expert/admin capabilities are guarded by database role policies. Sensitive message/profile values are omitted from audit events; only entity/action/changed-field names are stored. Only reviewed calendar and fertilizer rows and explicitly published market observations are selectable by app users.

`/api/v1/health` exercises the database health RPC. It returns `not_configured` or `not_ready` until a Supabase project exists, the migration is applied, and environment variables are installed. See [backend setup](BACKEND_SETUP.md). A live connection has not been confirmed because this repository has no project URL or credentials.

## Current boundaries and limitations

Guest use still reads local demo data and localStorage/IndexedDB. A sign-in screen and opt-in profile/case connection are implemented, but no Supabase project is configured or validated. Existing question drafts stay local. With a configured project, admins can assign cases to an expert UUID and the assigned expert can reply or close cases through protected APIs; owner-only role provisioning is documented. Admin role management, dispatch notifications, and content publishing are not implemented. Without backend configuration, expert/admin screens remain sample demos. Price ingestion, reviewed calendar records, and reviewed fertilizer publishing are also outstanding. The old FastAPI scaffold remains under `legacy/python-foundation/` and is not part of the deployed application.
