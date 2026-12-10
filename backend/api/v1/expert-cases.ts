import { ExpertCaseSubmissionSchema } from '../../../src/lib/schemas';
import { authenticateApiRequest, backendErrorResponse, invalidRequestResponse, readJsonBody } from '../../lib/supabase';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET(request: Request) {
  try {
    const { client } = await authenticateApiRequest(request);
    const { data, error } = await client.from('expert_cases').select('id,farmer_id,assigned_expert_id,idempotency_key,category,message,status,expert_reply,created_at,updated_at').order('created_at', { ascending: false }).limit(100);
    if (error) throw error;
    return Response.json({ data }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    return backendErrorResponse(error);
  }
}

export async function POST(request: Request) {
  try {
    const { client, user } = await authenticateApiRequest(request);
    const body = await readJsonBody(request, 8 * 1024);
    if (!body.ok) return invalidRequestResponse(body.message, body.status);
    const parsed = ExpertCaseSubmissionSchema.safeParse(body.value);
    if (!parsed.success) return invalidRequestResponse('Case category, message, or idempotency key is invalid.');

    const record = {
      farmer_id: user.id,
      category: parsed.data.category,
      message: parsed.data.message,
      idempotency_key: parsed.data.idempotencyKey,
    };
    const { data: prior, error: priorError } = await client.from('expert_cases').select('id,farmer_id,assigned_expert_id,idempotency_key,category,message,status,expert_reply,created_at,updated_at').eq('farmer_id', user.id).eq('idempotency_key', parsed.data.idempotencyKey).maybeSingle();
    if (priorError) throw priorError;
    if (prior) return Response.json({ data: prior, idempotent_replay: true }, { headers: { 'Cache-Control': 'no-store' } });

    const { data: inserted, error: insertError } = await client.from('expert_cases').insert(record).select('id,farmer_id,assigned_expert_id,idempotency_key,category,message,status,expert_reply,created_at,updated_at').maybeSingle();
    if (!insertError && inserted) return Response.json({ data: inserted }, { status: 201, headers: { 'Cache-Control': 'no-store' } });
    if (insertError?.code === 'P0001' && insertError.message.includes('case_submission_rate_limited')) {
      return Response.json({ error: { code: 'RATE_LIMITED', message: 'Too many questions were submitted recently. Try again later.' } }, { status: 429, headers: { 'Cache-Control': 'no-store' } });
    }
    if (insertError?.code !== '23505') throw insertError ?? new Error('Case submission did not return a record.');

    const { data: existing, error: existingError } = await client.from('expert_cases').select('id,farmer_id,assigned_expert_id,idempotency_key,category,message,status,expert_reply,created_at,updated_at').eq('farmer_id', user.id).eq('idempotency_key', parsed.data.idempotencyKey).single();
    if (existingError) throw existingError;
    return Response.json({ data: existing, idempotent_replay: true }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    return backendErrorResponse(error);
  }
}
