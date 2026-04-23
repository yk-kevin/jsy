import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { createCsv } from '@/lib/server/csv'
import { hasOpsSession } from '@/lib/server/ops-auth'

function csvResponse(filename: string, csv: string) {
  return new Response(`\uFEFF${csv}`, {
    headers: {
      'content-type': 'text/csv; charset=utf-8',
      'content-disposition': `attachment; filename="${filename}"`,
    },
  })
}

export async function GET(_request: Request, { params }: { params: Promise<{ resource: string }> }) {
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

  const { resource } = await params

  if (resource === 'contacts') {
    const contacts = await prisma.contactSubmission.findMany({
      orderBy: {
        createdAt: 'desc',
      },
      take: 1000,
    })

    return csvResponse(
      'contacts.csv',
      createCsv(
        ['id', 'createdAt', 'status', 'category', 'name', 'email', 'company', 'phone', 'message', 'sourcePage', 'locale'],
        contacts.map((item) => [
          item.id,
          item.createdAt,
          item.status,
          item.category,
          item.name,
          item.email,
          item.company,
          item.phone,
          item.message,
          item.sourcePage,
          item.locale,
        ]),
      ),
    )
  }

  if (resource === 'newsletter') {
    const subscribers = await prisma.newsletterSubscriber.findMany({
      orderBy: {
        createdAt: 'desc',
      },
      take: 1000,
    })

    return csvResponse(
      'newsletter-subscribers.csv',
      createCsv(
        ['id', 'createdAt', 'email', 'status', 'consentedAt', 'confirmedAt', 'unsubscribedAt', 'sourcePage', 'locale', 'providerSyncStatus'],
        subscribers.map((item) => [
          item.id,
          item.createdAt,
          item.email,
          item.status,
          item.consentedAt,
          item.confirmedAt,
          item.unsubscribedAt,
          item.sourcePage,
          item.locale,
          item.providerSyncStatus,
        ]),
      ),
    )
  }

  if (resource === 'users') {
    const users = await prisma.user.findMany({
      orderBy: {
        createdAt: 'desc',
      },
      take: 1000,
      select: {
        id: true,
        createdAt: true,
        email: true,
        name: true,
        nickname: true,
        displayName: true,
        phone: true,
        lastLoginAt: true,
      },
    })

    return csvResponse(
      'members.csv',
      createCsv(
        ['id', 'createdAt', 'email', 'name', 'nickname', 'displayName', 'phone', 'lastLoginAt'],
        users.map((item) => [item.id, item.createdAt, item.email, item.name, item.nickname, item.displayName, item.phone, item.lastLoginAt]),
      ),
    )
  }

  return NextResponse.json(
    {
      ok: false,
      code: 'OPS_EXPORT_NOT_FOUND',
      message: '指定されたエクスポート種別は存在しません。',
    },
    { status: 404 },
  )
}
