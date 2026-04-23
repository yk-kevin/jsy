import { NextResponse } from 'next/server'
import { clearOpsSession } from '@/lib/server/ops-auth'

export async function POST(request: Request) {
  await clearOpsSession()

  const accept = request.headers.get('accept') || ''

  if (accept.includes('text/html')) {
    return NextResponse.redirect(new URL('/ops/login', request.url), {
      status: 303,
    })
  }

  return NextResponse.json({
    ok: true,
    code: 'OPS_LOGOUT_SUCCESS',
    message: '運営画面からログアウトしました。',
  })
}
