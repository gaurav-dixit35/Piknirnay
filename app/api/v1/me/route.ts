import { GET as getMe } from '../../../../backend/api/v1/me';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET(request: Request) {
  return getMe(request);
}
