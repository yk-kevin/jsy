import { NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { normalizeEmail } from '@/lib/server/email'
import { hashPassword } from '@/lib/server/password'
import { getRequestMetadata } from '@/lib/server/request'
import { createUserSession } from '@/lib/server/session'

const schema = z.object({
  email: z.string().trim().email('メールアドレスの形式を確認してください。'),
  password: z.string().min(8, 'パスワードは8文字以上で入力してください。'),
  name: z.string().trim().max(80, 'お名前は80文字以内で入力してください。').optional().or(z.literal('')),
  nickname: z.string().trim().max(80, 'ニックネームは80文字以内で入力してください。').optional().or(z.literal('')),
  phone: z.string().trim().max(40, '電話番号は40文字以内で入力してください。').optional().or(z.literal('')),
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

  const email = normalizeEmail(parsed.data.email)
  const metadata = getRequestMetadata(request)

  try {
    const existingUser = await prisma.user.findUnique({
      where: {
        email,
      },
      select: {
        id: true,
      },
    })

    if (existingUser) {
      return NextResponse.json(
        {
          ok: false,
          code: 'EMAIL_ALREADY_REGISTERED',
          message: 'このメールアドレスは既に登録されています。',
          error: {
            formErrors: ['このメールアドレスは既に登録されています。'],
            fieldErrors: {
              email: ['このメールアドレスは既に登録されています。'],
            },
          },
        },
        { status: 409 },
      )
    }

    const user = await prisma.user.create({
      data: {
        email,
        passwordHash: hashPassword(parsed.data.password),
        name: parsed.data.name || null,
        nickname: parsed.data.nickname || null,
        displayName: parsed.data.nickname || parsed.data.name || email.split('@')[0],
        phone: parsed.data.phone || null,
        lastLoginAt: new Date(),
      },
      select: {
        id: true,
        email: true,
        name: true,
        nickname: true,
      },
    })

    await createUserSession(user.id, metadata)

    return NextResponse.json({
      ok: true,
      code: 'REGISTER_SUCCESS',
      message: '会員登録が完了しました。',
      user,
    })
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: 'REGISTER_FAILED',
        message: '現在会員登録できません。時間をおいて再度お試しください。',
        error: {
          formErrors: ['現在会員登録できません。時間をおいて再度お試しください。'],
          fieldErrors: {},
        },
      },
      { status: 500 },
    )
  }
}
