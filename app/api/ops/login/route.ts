import { NextResponse } from 'next/server'
import { z } from 'zod'
import { createOpsSession, isOpsAuthConfigured, verifyOpsAccessToken } from '@/lib/server/ops-auth'

const schema = z.object({
  token: z.string().min(1),
})

export async function POST(request: Request) {
  if (!isOpsAuthConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        code: 'OPS_AUTH_NOT_CONFIGURED',
        message: '運営画面のアクセストークンが設定されていません。',
      },
      { status: 500 },
    )
  }

  const body = await request.json().catch(() => null)
  const parsed = schema.safeParse(body)

  if (!parsed.success || !verifyOpsAccessToken(parsed.data.token)) {
    return NextResponse.json(
      {
        ok: false,
        code: 'OPS_AUTH_FAILED',
        message: 'アクセストークンが正しくありません。',
      },
      { status: 401 },
    )
  }

  await createOpsSession(request)

  return NextResponse.json({
    ok: true,
    code: 'OPS_LOGIN_SUCCESS',
    message: '運営画面にログインしました。',
  })
}
