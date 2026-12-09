# Architecture (Vercel foundation)

```text
Next.js App Router on Vercel (bom1)
  UI → typed facade src/lib/api/ → local adapter → Zod data + Dexie/IndexedDB
  Pure TypeScript engine + worker entry: implemented as primitives, not connected to UI or instantiated
  Optional stateless proxy route handlers: planned, secrets server-only
```

Vercel addendum supersedes the separate Python service/database plan. The previous minimal FastAPI files were moved intact under `legacy/python-foundation/` and are not invoked. There is no cross-device sync, identity service, real expert inbox, or cross-user analytics. The Mandi path contains one explicitly illustrative local price snapshot; there are no licensed/live price or yield feeds. Existing crop values remain demo content. The pilot geography and final crop list remain open. PWA caching covers the shell/static assets and generic offline page, not saved advice or sync.
