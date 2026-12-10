import { FarmProfileSchema } from '../../../src/lib/schemas';
import { authenticateApiRequest, backendErrorResponse, invalidRequestResponse, readJsonBody } from '../../lib/supabase';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET(request: Request) {
  try {
    const { client, user } = await authenticateApiRequest(request);
    const { data, error } = await client.from('profiles').select('id,display_name,farm_data,created_at,updated_at').eq('id', user.id).maybeSingle();
    if (error) throw error;
    return Response.json({ data }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    return backendErrorResponse(error);
  }
}

export async function PUT(request: Request) {
  try {
    const { client, user } = await authenticateApiRequest(request);
    const body = await readJsonBody(request, 16 * 1024);
    if (!body.ok) return invalidRequestResponse(body.message, body.status);
    const parsed = FarmProfileSchema.safeParse(body.value);
    if (!parsed.success) return invalidRequestResponse('Farm profile fields do not match the required format.');
    const { data, error } = await client.from('profiles').update({ farm_data: parsed.data }).eq('id', user.id).select('id,display_name,farm_data,created_at,updated_at').single();
    if (error) throw error;
    return Response.json({ data }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    return backendErrorResponse(error);
  }
}
