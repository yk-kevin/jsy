import { NextResponse } from 'next/server'
import { archiveCmsRecord, getCmsRecord, isCmsResourceKey, updateCmsRecord } from '@/lib/server/cms-admin'
import { hasOpsSession } from '@/lib/server/ops-auth'

function invalidResource() {
  return NextResponse.json(
    {
      ok: false,
      code: 'OPS_RESOURCE_NOT_FOUND',
      message: '指定されたコンテンツ種別は利用できません。',
    },
    { status: 404 },
  )
}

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

export async function GET(_request: Request, context: { params: Promise<{ resource: string; id: string }> }) {
  const authError = await requireOpsSession()
  if (authError) {
    return authError
  }

  const { resource, id } = await context.params
  if (!isCmsResourceKey(resource)) {
    return invalidResource()
  }

  const item = await getCmsRecord(resource, id)

  if (!item) {
    return NextResponse.json(
      {
        ok: false,
        code: 'OPS_ITEM_NOT_FOUND',
        message: '対象データが見つかりません。',
      },
      { status: 404 },
    )
  }

  return NextResponse.json({
    ok: true,
    item,
  })
}

export async function PATCH(request: Request, context: { params: Promise<{ resource: string; id: string }> }) {
  const authError = await requireOpsSession()
  if (authError) {
    return authError
  }

  const { resource, id } = await context.params
  if (!isCmsResourceKey(resource)) {
    return invalidResource()
  }

  const body = await request.json().catch(() => null)

  try {
    const item = await updateCmsRecord(resource, id, body)

    return NextResponse.json({
      ok: true,
      item,
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : '更新に失敗しました。'

    return NextResponse.json(
      {
        ok: false,
        code: 'OPS_UPDATE_FAILED',
        message,
      },
      { status: 400 },
    )
  }
}

export async function DELETE(_request: Request, context: { params: Promise<{ resource: string; id: string }> }) {
  const authError = await requireOpsSession()
  if (authError) {
    return authError
  }

  const { resource, id } = await context.params
  if (!isCmsResourceKey(resource)) {
    return invalidResource()
  }

  try {
    const item = await archiveCmsRecord(resource, id)

    return NextResponse.json({
      ok: true,
      item,
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'アーカイブに失敗しました。'

    return NextResponse.json(
      {
        ok: false,
        code: 'OPS_ARCHIVE_FAILED',
        message,
      },
      { status: 400 },
    )
  }
}
