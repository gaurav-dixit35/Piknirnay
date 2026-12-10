# Supabase backend setup

The application now has a server-side API layer for Supabase. The repository contains the connection code and a database migration; it does not contain credentials or a Supabase project. Until the project and environment variables below are configured, `/api/v1/health` deliberately reports `503 not_configured` and authenticated routes return `503 BACKEND_NOT_CONFIGURED`.

## 1. Create and configure the Supabase project

1. Create a Supabase project owned by the client/project organization. Choose the database region with the client based on its users and expected data location.
2. In **SQL Editor**, apply the SQL files in `backend/supabase/migrations/` in filename order. For an existing production database, take a backup and review the migrations first.
3. In **Project Settings → API**, copy the Project URL and publishable key. Do not copy a secret/service-role key into the app.
4. Add these values to `.env.local` for local development and to the Vercel project's Development, Preview, and Production environments:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_KEY
   ```

5. Restart the Next.js process after changing local environment variables.
6. In Supabase **Authentication → URL Configuration**, set the local and deployed Site URL/redirect allowlist before enabling sign-in. Add the actual production domain and only the required preview domains.
7. Enable the Supabase **Email/Password** sign-in method. The app has a sign-in screen for existing accounts but no public sign-up form. Provision farmer accounts through the project owner's controlled process. Password recovery is not implemented yet.

## 2. First administrator

Newly registered accounts receive only the `farmer` role from the database trigger. Roles cannot be assigned or changed through the public application API. After the authorized project owner confirms the first administrator's Supabase user UUID, they can grant the role from the Supabase SQL Editor:

```sql
insert into public.user_roles (user_id, role)
values ('CONFIRMED_AUTH_USER_UUID', 'admin')
on conflict (user_id, role) do nothing;
```

Do not accept role names from client form fields or user-editable auth metadata. Future admin/role-management operations must use a server-authorized admin path and produce an audit trail.

To provision an expert account, first identify its Supabase Auth UUID in the owner-controlled dashboard/SQL editor, then grant the role directly:

```sql
insert into public.user_roles (user_id, role)
values ('CONFIRMED_EXPERT_AUTH_USER_UUID', 'expert')
on conflict (user_id, role) do nothing;
```

The admin case workspace asks for that expert UUID when assigning a case. Do not grant the expert role based only on an unverified email or user request.

## 3. Verify the connection

With the migration and environment configured, run the app and request:

```text
GET http://localhost:3000/api/v1/health
```

Expected ready response:

```json
{"status":"ready","dependencies":{"database":"ok"}}
```

Before configuration, `503 not_configured` is expected. If configured but the migration/API is unavailable, it returns `503 not_ready` without exposing database internals. Authenticated endpoints are under `/api/v1/`; they require `Authorization: Bearer <Supabase access token>`. The server verifies the token with Supabase Auth and then queries under that user's RLS scope.

## 4. Included foundation

- `app/api/v1/health`: checks the actual Supabase database API through the migration's health RPC.
- `app/api/v1/me`: returns the verified caller, profile, and database-assigned roles.
- `app/api/v1/profile`: reads/updates only the caller's farm profile.
- `app/api/v1/expert-cases`: lists rows allowed by RLS and submits a case with an idempotency key.
- `app/api/v1/expert-cases/[caseId]`: lets admins assign open cases to existing expert accounts and assigned experts reply or close their own cases.
- `backend/`: server-side API handlers, Supabase server client, database types, price contracts, and SQL migrations.
- `backend/calendar/` and `backend/fertilizer/`: validated content contracts and matching/mapping helpers.
- `src/lib/backend/`: browser Supabase client and same-origin request helper used by the UI.
- Migration tables: profiles, immutable-by-user roles, expert cases, audit events, market observations, sowing windows, and fertilizer topics. Unreviewed price/calendar/content records are not exposed to app users; no demonstration/live records are seeded.

The database applies a starter cap of ten new expert cases per farmer per hour. This is an abuse-prevention default and can be adjusted after the client confirms expected usage.

Farm profile and expert-question workflows use the protected API only after the signed-in user enables account sync on the Account page. Existing local farm data requires an explicit upload action. Existing local question drafts are never auto-uploaded. Account-synced profiles and cases are kept out of shared guest storage; signing out refreshes the app to device-only records. New questions can be stored under the account. Case assignment/replies work for configured admin/expert users, but notification dispatch is not implemented.

RLS is enabled on every public table. The application uses only the publishable key, never a service-role key. The account, farmer profile, and farmer question flows use the API after sign-in and explicit per-account consent. Configured expert/admin workspace routes check the signed-in user's database role. The live case UI supports admin assignment by expert account UUID and assigned-expert replies/closure; the first admin must provision expert roles through the documented owner-only process. Content publishing remains unimplemented. Market ingestion, calendar data, fertilizer topic publishing, general API rate limiting/monitoring, and Vercel production connection verification remain later work.
