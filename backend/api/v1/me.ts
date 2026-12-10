import { authenticateApiRequest, backendErrorResponse } from '../../lib/supabase';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET(request: Request) {
  try {
    const { client, user } = await authenticateApiRequest(request);
    const [{ data: profile, error: profileError }, { data: roles, error: roleError }] = await Promise.all([
      client.from('profiles').select('id,display_name,farm_data,created_at,updated_at').eq('id', user.id).maybeSingle(),
      client.from('user_roles').select('role').eq('user_id', user.id),
    ]);
    if (profileError || roleError) throw profileError ?? roleError;
    return Response.json({ data: { user: { id: user.id, email: user.email ?? null }, profile, roles: roles?.map(row => row.role) ?? [] } }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    return backendErrorResponse(error);
  }
}
