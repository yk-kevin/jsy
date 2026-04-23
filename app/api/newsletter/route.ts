import { NextResponse } from 'next/server'
import { NewsletterConsentEventType, NewsletterSubscriberStatus } from '@prisma/client'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { normalizeEmail } from '@/lib/server/email'
import { shouldExposeMailDebugInfo } from '@/lib/server/mailer'
import { sendNewsletterConfirmationEmail } from '@/lib/server/notifications'
import { getRequestMetadata } from '@/lib/server/request'
import { createOpaqueToken, hashOpaqueToken } from '@/lib/server/token'

const DEFAULT_CONSENT_VERSION = 'phase1-double-opt-in-v1'

const schema = z.object({
  email: z.string().trim().email('メールアドレスの形式を確認してください。'),
  consent: z.literal(true, {
    errorMap: () => ({ message: 'メール配信への同意が必要です。' }),
  }),
  consentVersion: z.string().trim().max(80).optional(),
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

  const email = normalizeEmail(parsed.data.email)
  const consentVersion = parsed.data.consentVersion || DEFAULT_CONSENT_VERSION
  const source = parsed.data.source || 'website'
  const sourcePage = parsed.data.sourcePage || '/contact'
  const locale = parsed.data.locale || 'ja'
  const metadata = getRequestMetadata(request)
  const rawToken = createOpaqueToken()
  const tokenHash = hashOpaqueToken(rawToken)
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000)

  try {
    const subscriber = await prisma.newsletterSubscriber.upsert({
      where: {
        email,
      },
      create: {
        email,
        status: NewsletterSubscriberStatus.PENDING_CONFIRMATION,
        consentVersion,
        consentedAt: new Date(),
        source,
        sourcePage,
        locale,
      },
      update: {
        status: NewsletterSubscriberStatus.PENDING_CONFIRMATION,
        consentVersion,
        consentedAt: new Date(),
        unsubscribedAt: null,
        source,
        sourcePage,
        locale,
      },
      select: {
        id: true,
        email: true,
        status: true,
      },
    })

    await prisma.newsletterConfirmationToken.deleteMany({
      where: {
        subscriberId: subscriber.id,
        consumedAt: null,
      },
    })

    await prisma.newsletterConfirmationToken.create({
      data: {
        subscriberId: subscriber.id,
        tokenHash,
        expiresAt,
        requestedIpAddress: metadata.ipAddress,
        requestedUserAgent: metadata.userAgent,
      },
    })

    await prisma.newsletterConsentEvent.create({
      data: {
        subscriberId: subscriber.id,
        type: NewsletterConsentEventType.REQUESTED,
        consentVersion,
        source,
        sourcePage,
        locale,
        ipAddress: metadata.ipAddress,
        userAgent: metadata.userAgent,
      },
    })

    const delivery = await sendNewsletterConfirmationEmail({
      request,
      email: subscriber.email,
      token: rawToken,
      expiresAt,
    })

    if (!delivery.delivered) {
      return NextResponse.json(
        {
          ok: false,
          code: 'NEWSLETTER_CONFIRMATION_DELIVERY_UNAVAILABLE',
          message: '確認メールの送信設定がまだ完了していません。時間をおいて再度お試しください。',
          error: {
            formErrors: ['確認メールの送信設定がまだ完了していません。時間をおいて再度お試しください。'],
            fieldErrors: {},
          },
        },
        { status: 503 },
      )
    }

    return NextResponse.json({
      ok: true,
      code: 'NEWSLETTER_CONFIRMATION_PENDING',
      message: '登録を受け付けました。確認メールの案内に従って登録を完了してください。',
      subscriber: {
        email: subscriber.email,
        status: subscriber.status,
      },
      confirmationUrl: shouldExposeMailDebugInfo(delivery) ? delivery.confirmationUrl : undefined,
      confirmationExpiresAt: expiresAt.toISOString(),
      provider: delivery.provider,
    })
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: 'NEWSLETTER_SUBSCRIBE_FAILED',
        message: '現在メールマガジン登録を受け付けできません。時間をおいて再度お試しください。',
        error: {
          formErrors: ['現在メールマガジン登録を受け付けできません。時間をおいて再度お試しください。'],
          fieldErrors: {},
        },
      },
      { status: 500 },
    )
  }
}
