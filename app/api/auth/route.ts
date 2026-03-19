import { cookies } from 'next/headers';

export async function POST(request: Request) {
  const { password } = await request.json();
  const adminPassword = process.env.ADMIN_PASSWORD || 'prostudio2024';

  if (password === adminPassword) {
    const cookieStore = await cookies();
    cookieStore.set('admin_auth', 'true', {
      maxAge: 60 * 60 * 24,
      httpOnly: true,
      path: '/',
      sameSite: 'lax',
    });
    return Response.json({ success: true });
  }

  return Response.json({ success: false }, { status: 401 });
}
