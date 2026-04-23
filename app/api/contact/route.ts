import { NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { normalizeEmail } from '@/lib/server/email'
import { sendContactNotificationEmail } from '@/lib/server/notifications'
import { getCurrentUser } from '@/lib/server/session'

const schema = z.object({
  name: z.string().trim().min(1, 'お名前を入力してください。').max(80, 'お名前は80文字以内で入力してください。'),
  email: z.string().trim().email('メールアドレスの形式を確認してください。'),
  category: z.string().trim().min(1, 'お問い合わせ種別を選択してください。').max(80, 'お問い合わせ種別が長すぎます。'),
  message: z
    .string()
    .trim()
    .min(10, 'お問い合わせ内容は10文字以上で入力してください。')
    .max(2000, 'お問い合わせ内容は2000文字以内で入力してください。'),
  company: z.string().trim().max(120, '会社名は120文字以内で入力してください。').optional().or(z.literal('')),
  phone: z.string().trim().max(40, '電話番号は40文字以内で入力してください。').optional().or(z.literal('')),
  source: z.string().trim().max(80).optional(),
  sourcePage: z.string().trim().max(120).optional(),
  locale: z.string().trim().max(20).optional(),
})

function validationErrorResponse(fieldErrors: Record<string, string[] | undefined>) {
  return NextResponse.json(
    {
      ok: false,
      code: 'VALIDATION_ERROR',
      message: '入力内容を確認してください。',
      error: {
        fieldErrors,
        formErrors: [],
      },
    },
    { status: 400 },
  )
}

export async function POST(request: Request) {
  let body: unknown

  try {
    body = await request.json()
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: 'INVALID_JSON',
        message: '送信形式が正しくありません。',
        error: {
          formErrors: ['送信形式が正しくありません。'],
          fieldErrors: {},
        },
      },
      { status: 400 },
    )
  }

  const parsed = schema.safeParse(body)

  if (!parsed.success) {
    return validationErrorResponse(parsed.error.flatten().fieldErrors)
  }

  const user = await getCurrentUser()

  try {
    const submission = await prisma.contactSubmission.create({
      data: {
        userId: user?.id ?? null,
        name: parsed.data.name,
        email: normalizeEmail(parsed.data.email),
        category: parsed.data.category,
        company: parsed.data.company || null,
        phone: parsed.data.phone || null,
        message: parsed.data.message,
        source: parsed.data.source || 'website',
        sourcePage: parsed.data.sourcePage || '/contact',
        locale: parsed.data.locale || 'ja',
      },
      select: {
        id: true,
        createdAt: true,
        name: true,
        email: true,
        category: true,
        company: true,
        phone: true,
        message: true,
        sourcePage: true,
        locale: true,
      },
    })

    try {
      await sendContactNotificationEmail(submission)
    } catch (error) {
      console.error('contact_notification_failed', error)
    }

    return NextResponse.json({
      ok: true,
      code: 'CONTACT_SUBMITTED',
      message: 'お問い合わせを受け付けました。通常2営業日以内を目安にご連絡いたします。',
      submission: {
        id: submission.id,
        createdAt: submission.createdAt,
      },
    })
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: 'CONTACT_SAVE_FAILED',
        message: '現在お問い合わせを受け付けできません。時間をおいて再度お試しください。',
        error: {
          formErrors: ['現在お問い合わせを受け付けできません。時間をおいて再度お試しください。'],
          fieldErrors: {},
        },
      },
      { status: 500 },
    )
  }
}
