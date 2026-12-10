import { BackendNotConfiguredError, createPublicSupabaseClient } from '../../lib/supabase';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET() {
  try {
    const supabase = createPublicSupabaseClient();
    const { data, error } = await supabase.rpc('backend_health');
    if (error || !data?.some(check => check.status === 'ok')) {
      return Response.json({ status: 'not_ready', dependencies: { database: 'unavailable' } }, { status: 503, headers: { 'Cache-Control': 'no-store' } });
    }
    return Response.json({ status: 'ready', dependencies: { database: 'ok' } }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    if (error instanceof BackendNotConfiguredError) {
      return Response.json({ status: 'not_configured', dependencies: { database: 'not_configured' } }, { status: 503, headers: { 'Cache-Control': 'no-store' } });
    }
    return Response.json({ status: 'not_ready', dependencies: { database: 'unavailable' } }, { status: 503, headers: { 'Cache-Control': 'no-store' } });
  }
}
