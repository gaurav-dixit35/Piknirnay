'use client';

import { getSupabaseBrowserClient } from './browser-client';

export function isBackendConfigured() {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
}

export async function getBackendSession() {
  if (!isBackendConfigured()) return null;
  const { data, error } = await getSupabaseBrowserClient().auth.getSession();
  if (error) throw new Error('Could not read the sign-in session.');
  return data.session;
}

export class BackendRequestError extends Error {
  constructor(readonly status: number, readonly code: string, message: string) {
    super(message);
    this.name = 'BackendRequestError';
  }
}

export async function requestBackend<T>(path: `/api/v1/${string}`, init: RequestInit = {}): Promise<T> {
  const supabase = getSupabaseBrowserClient();
  const { data: { session }, error: sessionError } = await supabase.auth.getSession();
  if (sessionError) throw new BackendRequestError(401, 'SESSION_ERROR', 'Could not read the sign-in session.');
  if (!session?.access_token) throw new BackendRequestError(401, 'UNAUTHORIZED', 'Sign in is required for this request.');

  const headers = new Headers(init.headers);
  headers.set('Authorization', `Bearer ${session.access_token}`);
  if (init.body && !headers.has('Content-Type')) headers.set('Content-Type', 'application/json');
  const response = await fetch(path, { ...init, headers, cache: 'no-store' });
  let payload: unknown;
  try { payload = await response.json(); } catch { throw new BackendRequestError(response.status, 'INVALID_RESPONSE', 'The backend returned an unreadable response.'); }
  if (!response.ok) {
    const failure = payload as { error?: { code?: string; message?: string } };
    throw new BackendRequestError(response.status, failure.error?.code ?? 'REQUEST_FAILED', failure.error?.message ?? 'The request could not be completed.');
  }
  return payload as T;
}
