import { NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { normalizeEmail } from '@/lib/server/email'
import { verifyPassword } from '@/lib/server/password'
import { getRequestMetadata } from '@/lib/server/request'
import { createUserSession } from '@/lib/server/session'

const schema = z.object({
  email: z.string().trim().email('メールアドレスの形式を確認してください。'),
  password: z.string().min(8, 'パスワードは8文字以上で入力してください。'),
})

function invalidCredentialsResponse() {
  return NextResponse.json(
    {
      ok: false,
      code: 'INVALID_CREDENTIALS',
      message: 'メールアドレスまたはパスワードが正しくありません。',
      error: {
        formErrors: ['メールアドレスまたはパスワードが正しくありません。'],
        fieldErrors: {},
      },
    },
    { status: 401 },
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
    return NextResponse.json(
      {
        ok: false,
        code: 'VALIDATION_ERROR',
        message: '入力内容を確認してください。',
        error: {
          fieldErrors: parsed.error.flatten().fieldErrors,
          formErrors: [],
        },
      },
      { status: 400 },
    )
  }

  const email = normalizeEmail(parsed.data.email)
  const metadata = getRequestMetadata(request)

  try {
    const user = await prisma.user.findUnique({
      where: {
        email,
      },
      select: {
        id: true,
        email: true,
        name: true,
        nickname: true,
        passwordHash: true,
      },
    })

    if (!user) {
      return invalidCredentialsResponse()
    }

    const isValidPassword = verifyPassword(parsed.data.password, user.passwordHash)

    if (!isValidPassword) {
      return invalidCredentialsResponse()
    }

    await prisma.user.update({
      where: {
        id: user.id,
      },
      data: {
        lastLoginAt: new Date(),
      },
    })

    await createUserSession(user.id, metadata)

    return NextResponse.json({
      ok: true,
      code: 'LOGIN_SUCCESS',
      message: 'ログインしました。',
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        nickname: user.nickname,
      },
    })
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: 'LOGIN_FAILED',
        message: '現在ログインできません。時間をおいて再度お試しください。',
        error: {
          formErrors: ['現在ログインできません。時間をおいて再度お試しください。'],
          fieldErrors: {},
        },
      },
      { status: 500 },
    )
  }
}
