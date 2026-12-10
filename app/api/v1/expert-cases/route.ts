import { GET as getExpertCases, POST as createExpertCase } from '../../../../backend/api/v1/expert-cases';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET(request: Request) {
  return getExpertCases(request);
}

export async function POST(request: Request) {
  return createExpertCase(request);
}
