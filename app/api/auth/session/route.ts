import { NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/server/session'

export async function GET() {
  const user = await getCurrentUser()

  if (!user) {
    return NextResponse.json(
      {
        ok: false,
        code: 'UNAUTHORIZED',
        message: 'ログインが必要です。',
        error: {
          formErrors: ['ログインが必要です。'],
          fieldErrors: {},
        },
      },
      { status: 401 },
    )
  }

  return NextResponse.json({
    ok: true,
    code: 'SESSION_ACTIVE',
    message: 'ログイン中です。',
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      nickname: user.nickname,
      displayName: user.displayName,
    },
  })
}
