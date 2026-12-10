import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '../database.types';

export class BackendNotConfiguredError extends Error {
  constructor() {
    super('The application backend is not configured.');
    this.name = 'BackendNotConfiguredError';
  }
}

export class UnauthorizedError extends Error {
  constructor() {
    super('A valid sign-in session is required.');
    this.name = 'UnauthorizedError';
  }
}

export class ForbiddenError extends Error {
  constructor() {
    super('Your account is not authorized for this operation.');
    this.name = 'ForbiddenError';
  }
}

export class BackendUnavailableError extends Error {
  constructor() {
    super('The application backend is temporarily unavailable.');
    this.name = 'BackendUnavailableError';
  }
}

function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new BackendNotConfiguredError();
  return { url, key };
}

export function createPublicSupabaseClient(): SupabaseClient<Database> {
  const { url, key } = getSupabaseConfig();
  return createClient<Database>(url, key, {
    auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
  });
}

export async function authenticateApiRequest(request: Request) {
  const authorization = request.headers.get('authorization');
  const match = authorization?.match(/^Bearer\s+([^\s]+)$/i);
  if (!match) throw new UnauthorizedError();

  const { url, key } = getSupabaseConfig();
  const token = match[1];
  const client = createClient<Database>(url, key, {
    auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
    global: { headers: { Authorization: `Bearer ${token}` } },
  });
  let result: Awaited<ReturnType<typeof client.auth.getUser>>;
  try {
    result = await client.auth.getUser(token);
  } catch {
    throw new BackendUnavailableError();
  }
  if (result.error) {
    const status = 'status' in result.error ? result.error.status : undefined;
    if (status === 401 || status === 403) throw new UnauthorizedError();
    throw new BackendUnavailableError();
  }
  if (!result.data.user) throw new UnauthorizedError();
  return { client, user: result.data.user };
}

export function backendErrorResponse(error: unknown) {
  if (error instanceof BackendNotConfiguredError) {
    return Response.json({ error: { code: 'BACKEND_NOT_CONFIGURED', message: error.message } }, { status: 503, headers: { 'Cache-Control': 'no-store' } });
  }
  if (error instanceof UnauthorizedError) {
    return Response.json({ error: { code: 'UNAUTHORIZED', message: error.message } }, { status: 401, headers: { 'Cache-Control': 'no-store' } });
  }
  if (error instanceof ForbiddenError) {
    return Response.json({ error: { code: 'FORBIDDEN', message: error.message } }, { status: 403, headers: { 'Cache-Control': 'no-store' } });
  }
  if (error instanceof BackendUnavailableError) {
    return Response.json({ error: { code: 'BACKEND_UNAVAILABLE', message: error.message } }, { status: 502, headers: { 'Cache-Control': 'no-store' } });
  }
  return Response.json({ error: { code: 'BACKEND_UNAVAILABLE', message: 'The request could not be completed.' } }, { status: 502, headers: { 'Cache-Control': 'no-store' } });
}

export async function readJsonBody(request: Request, maxBytes: number): Promise<{ ok: true; value: unknown } | { ok: false; status: 400 | 413 | 415; message: string }> {
  if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) {
    return { ok: false, status: 415, message: 'Content-Type must be application/json.' };
  }
  const declaredLength = Number(request.headers.get('content-length') ?? 0);
  if (declaredLength > maxBytes) return { ok: false, status: 413, message: 'The request body is too large.' };

  const reader = request.body?.getReader();
  if (!reader) return { ok: false, status: 400, message: 'The request body is empty.' };
  const chunks: Uint8Array[] = [];
  let length = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    length += value.byteLength;
    if (length > maxBytes) {
      await reader.cancel();
      return { ok: false, status: 413, message: 'The request body is too large.' };
    }
    chunks.push(value);
  }
  try {
    const bytes = new Uint8Array(length);
    let offset = 0;
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
    return { ok: true, value: JSON.parse(new TextDecoder().decode(bytes)) as unknown };
  } catch {
    return { ok: false, status: 400, message: 'Send valid JSON.' };
  }
}

export function invalidRequestResponse(message = 'The request body is invalid.', status: 400 | 413 | 415 = 400) {
  const code = status === 413 ? 'PAYLOAD_TOO_LARGE' : status === 415 ? 'UNSUPPORTED_MEDIA_TYPE' : 'INVALID_REQUEST';
  return Response.json({ error: { code, message } }, { status, headers: { 'Cache-Control': 'no-store' } });
}
