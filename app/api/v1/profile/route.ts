import { GET as getProfile, PUT as updateProfile } from '../../../../backend/api/v1/profile';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET(request: Request) {
  return getProfile(request);
}

export async function PUT(request: Request) {
  return updateProfile(request);
}
