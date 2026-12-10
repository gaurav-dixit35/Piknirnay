import { GET as getHealth } from '../../../../backend/api/v1/health';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET() {
  return getHealth();
}
