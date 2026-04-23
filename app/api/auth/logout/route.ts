import { NextResponse } from 'next/server'
import { clearUserSession } from '@/lib/server/session'

export async function POST() {
  await clearUserSession()

  return NextResponse.json({
    ok: true,
    code: 'LOGOUT_SUCCESS',
    message: 'ログアウトしました。',
  })
}
