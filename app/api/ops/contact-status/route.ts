import { ContactSubmissionStatus } from '@prisma/client'
import { NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { hasOpsSession } from '@/lib/server/ops-auth'

const schema = z.object({
  id: z.string().min(1),
  status: z.nativeEnum(ContactSubmissionStatus),
})

export async function POST(request: Request) {
  if (!(await hasOpsSession())) {
    return NextResponse.json(
      {
        ok: false,
        code: 'OPS_UNAUTHORIZED',
        message: '運営画面へのログインが必要です。',
      },
      { status: 401 },
    )
  }

  const body = await request.json().catch(() => null)
  const parsed = schema.safeParse(body)

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        code: 'VALIDATION_ERROR',
        message: '更新内容を確認してください。',
      },
      { status: 400 },
    )
  }

  const handledAt = parsed.data.status === ContactSubmissionStatus.RESPONDED || parsed.data.status === ContactSubmissionStatus.CLOSED ? new Date() : null

  const submission = await prisma.contactSubmission.update({
    where: {
      id: parsed.data.id,
    },
    data: {
      status: parsed.data.status,
      handledAt,
    },
    select: {
      id: true,
      status: true,
      handledAt: true,
    },
  })

  return NextResponse.json({
    ok: true,
    code: 'CONTACT_STATUS_UPDATED',
    message: 'お問い合わせステータスを更新しました。',
    submission,
  })
}
