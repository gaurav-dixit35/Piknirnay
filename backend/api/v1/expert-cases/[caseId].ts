import { z } from 'zod';
import { ExpertCaseAssignmentSchema, ExpertCaseResponseSchema } from '../../../../src/lib/schemas';
import { authenticateApiRequest, backendErrorResponse, ForbiddenError, invalidRequestResponse, readJsonBody } from '../../../lib/supabase';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const CaseIdSchema = z.string().uuid();
const SELECT_CASE = 'id,farmer_id,assigned_expert_id,idempotency_key,category,message,status,expert_reply,created_at,updated_at';

async function hasRole(client: Awaited<ReturnType<typeof authenticateApiRequest>>['client'], userId: string, role: 'expert' | 'admin') {
  const { data, error } = await client.from('user_roles').select('role').eq('user_id', userId).eq('role', role).maybeSingle();
  if (error) throw error;
  return Boolean(data);
}

export async function PATCH(request: Request, context: { params: Promise<{ caseId: string }> }) {
  try {
    const { client, user } = await authenticateApiRequest(request);
    if (!await hasRole(client, user.id, 'expert')) throw new ForbiddenError();
    const { caseId } = await context.params;
    if (!CaseIdSchema.safeParse(caseId).success) return invalidRequestResponse('Case ID is invalid.');
    const body = await readJsonBody(request, 4 * 1024);
    if (!body.ok) return invalidRequestResponse(body.message, body.status);
    const parsed = ExpertCaseResponseSchema.safeParse(body.value);
    if (!parsed.success) return invalidRequestResponse('Case status or reply is invalid.');

    const { data, error } = await client.from('expert_cases').update({
      status: parsed.data.status,
      ...(parsed.data.status === 'answered' ? { expert_reply: parsed.data.expertReply } : {}),
    }).eq('id', caseId).eq('assigned_expert_id', user.id).in('status', ['submitted', 'assigned']).select(SELECT_CASE).maybeSingle();
    if (error) throw error;
    if (!data) return Response.json({ error: { code: 'CASE_NOT_FOUND', message: 'The assigned case was not found or is no longer open.' } }, { status: 404, headers: { 'Cache-Control': 'no-store' } });
    return Response.json({ data }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    return backendErrorResponse(error);
  }
}

export async function PUT(request: Request, context: { params: Promise<{ caseId: string }> }) {
  try {
    const { client, user } = await authenticateApiRequest(request);
    if (!await hasRole(client, user.id, 'admin')) throw new ForbiddenError();
    const { caseId } = await context.params;
    if (!CaseIdSchema.safeParse(caseId).success) return invalidRequestResponse('Case ID is invalid.');
    const body = await readJsonBody(request, 2 * 1024);
    if (!body.ok) return invalidRequestResponse(body.message, body.status);
    const parsed = ExpertCaseAssignmentSchema.safeParse(body.value);
    if (!parsed.success) return invalidRequestResponse('An expert account UUID is required.');

    const { data: expert, error: roleError } = await client.from('user_roles').select('user_id').eq('user_id', parsed.data.assignedExpertId).eq('role', 'expert').maybeSingle();
    if (roleError) throw roleError;
    if (!expert) return invalidRequestResponse('The selected account does not have the expert role.', 400);

    const { data, error } = await client.from('expert_cases').update({ assigned_expert_id: expert.user_id, status: 'assigned' })
      .eq('id', caseId).in('status', ['submitted', 'assigned']).select(SELECT_CASE).maybeSingle();
    if (error) throw error;
    if (!data) return Response.json({ error: { code: 'CASE_NOT_FOUND', message: 'The case was not found or is already closed.' } }, { status: 404, headers: { 'Cache-Control': 'no-store' } });
    return Response.json({ data }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    return backendErrorResponse(error);
  }
}
