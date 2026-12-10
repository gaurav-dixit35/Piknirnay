import { PATCH as updateAssignedCase, PUT as assignCase } from '../../../../../backend/api/v1/expert-cases/[caseId]';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

type RouteContext = { params: Promise<{ caseId: string }> };

export async function PATCH(request: Request, context: RouteContext) {
  return updateAssignedCase(request, context);
}

export async function PUT(request: Request, context: RouteContext) {
  return assignCase(request, context);
}
