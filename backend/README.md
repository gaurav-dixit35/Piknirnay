# Backend directory

Server-side application code and backend-owned data files are kept here:

- `api/v1/` contains request handlers called by the Next.js route adapters.
- `lib/` contains server-only provider and authentication helpers.
- `database.types.ts` contains generated-shape database types shared with the browser client.
- `supabase/migrations/` contains SQL migrations.
- `prices/` contains the canonical price source contract and normalization logic.
- `calendar/` contains reviewed-window validation and crop/location matching logic.
- `fertilizer/` contains the trilingual topic contract and database-to-UI mapping.

Next.js requires route entrypoints to live under `app/api/`, so those small files remain in the framework's required location and delegate directly to `backend/api/`. Browser-only Supabase session code and the UI request helper stay under `src/lib/backend/` because they are frontend integration code.

No Supabase project is configured. The SQL migration has not been applied to a database.
