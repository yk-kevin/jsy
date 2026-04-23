import { NextResponse } from 'next/server'
import { getHomeSettingsRecord, updateHomeSettings } from '@/lib/server/cms-admin'
import { hasOpsSession } from '@/lib/server/ops-auth'

async function requireOpsSession() {
  if (!(await hasOpsSession())) {
    return NextResponse.json(
      {
        ok: false,
        code: 'OPS_AUTH_REQUIRED',
        message: '運営画面へのログインが必要です。',
      },
      { status: 401 },
    )
  }

  return null
}

export async function GET() {
  const authError = await requireOpsSession()
  if (authError) {
    return authError
  }

  const item = await getHomeSettingsRecord()

  return NextResponse.json({
    ok: true,
    item,
  })
}

export async function PUT(request: Request) {
  const authError = await requireOpsSession()
  if (authError) {
    return authError
  }

  const body = await request.json().catch(() => null)

  try {
    const item = await updateHomeSettings(body)

    return NextResponse.json({
      ok: true,
      item,
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'ホーム設定の保存に失敗しました。'

    return NextResponse.json(
      {
        ok: false,
        code: 'OPS_HOME_SETTINGS_FAILED',
        message,
      },
      { status: 400 },
    )
  }
}
