import { ContentStatus } from '@prisma/client'
import { NextResponse } from 'next/server'
import { z } from 'zod'
import { createCmsRecord, getCmsList, isCmsResourceKey } from '@/lib/server/cms-admin'
import { hasOpsSession } from '@/lib/server/ops-auth'

const querySchema = z.object({
  q: z.string().optional(),
  status: z.union([z.nativeEnum(ContentStatus), z.literal('ALL')]).optional(),
})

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

export async function GET(request: Request, context: { params: Promise<{ resource: string }> }) {
  const authError = await requireOpsSession()
  if (authError) {
    return authError
  }

  const { resource } = await context.params
  if (!isCmsResourceKey(resource)) {
    return invalidResource()
  }

  const { searchParams } = new URL(request.url)
  const parsed = querySchema.safeParse({
    q: searchParams.get('q') ?? undefined,
    status: searchParams.get('status') ?? undefined,
  })

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        code: 'OPS_QUERY_INVALID',
        message: '検索条件を確認してください。',
      },
      { status: 400 },
    )
  }

  const items = await getCmsList(resource, parsed.data)

  return NextResponse.json({
    ok: true,
    items,
  })
}

export async function POST(request: Request, context: { params: Promise<{ resource: string }> }) {
  const authError = await requireOpsSession()
  if (authError) {
    return authError
  }

  const { resource } = await context.params
  if (!isCmsResourceKey(resource)) {
    return invalidResource()
  }

  const body = await request.json().catch(() => null)

  try {
    const item = await createCmsRecord(resource, body)

    return NextResponse.json({
      ok: true,
      item,
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : '保存に失敗しました。'

    return NextResponse.json(
      {
        ok: false,
        code: 'OPS_CREATE_FAILED',
        message,
      },
      { status: 400 },
    )
  }
}
