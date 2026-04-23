import { ExternalSyncStatus, NewsletterConsentEventType, NewsletterSubscriberStatus } from '@prisma/client'
import { prisma } from '@/lib/prisma'
import { hashOpaqueToken } from '@/lib/server/token'

function renderPage(title: string, description: string) {
  return new Response(
    `<!doctype html>
<html lang="ja">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${title}</title>
    <style>
      body { margin: 0; font-family: sans-serif; background: #f7f1e8; color: #2f2418; }
      main { max-width: 640px; margin: 0 auto; padding: 64px 24px; }
      .card { background: #fffaf2; border: 1px solid #dfd2be; border-radius: 24px; padding: 32px; box-shadow: 0 16px 40px rgba(85, 66, 45, 0.08); }
      h1 { margin: 0 0 16px; font-size: 28px; }
      p { margin: 0; line-height: 1.8; }
    </style>
  </head>
  <body>
    <main>
      <section class="card">
        <h1>${title}</h1>
        <p>${description}</p>
      </section>
    </main>
  </body>
</html>`,
    {
      headers: {
        'content-type': 'text/html; charset=utf-8',
      },
    },
  )
}

export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get('token')

  if (!token) {
    return renderPage('確認リンクが無効です', '確認リンクが見つかりませんでした。メール内のURLをもう一度ご確認ください。')
  }

  const tokenHash = hashOpaqueToken(token)
  const confirmationToken = await prisma.newsletterConfirmationToken.findUnique({
    where: {
      tokenHash,
    },
    include: {
      subscriber: true,
    },
  })

  if (!confirmationToken) {
    return renderPage('確認リンクが無効です', '確認リンクの内容が正しくありません。再度登録をお試しください。')
  }

  if (confirmationToken.consumedAt) {
    return renderPage('登録確認は完了しています', 'この確認リンクはすでに使用済みです。登録確認は完了しています。')
  }

  if (confirmationToken.expiresAt <= new Date()) {
    return renderPage('確認リンクの有効期限が切れています', '確認リンクの有効期限が切れています。再度メルマガ登録をお試しください。')
  }

  const subscriber = confirmationToken.subscriber

  await prisma.$transaction([
    prisma.newsletterConfirmationToken.update({
      where: {
        id: confirmationToken.id,
      },
      data: {
        consumedAt: new Date(),
      },
    }),
    prisma.newsletterSubscriber.update({
      where: {
        id: subscriber.id,
      },
      data: {
        status: NewsletterSubscriberStatus.SUBSCRIBED,
        confirmedAt: new Date(),
        unsubscribedAt: null,
        providerSyncStatus: ExternalSyncStatus.NOT_SYNCED,
      },
    }),
    prisma.newsletterConsentEvent.create({
      data: {
        subscriberId: subscriber.id,
        type: NewsletterConsentEventType.CONFIRMED,
        consentVersion: subscriber.consentVersion,
        source: subscriber.source,
        sourcePage: subscriber.sourcePage,
        locale: subscriber.locale,
      },
    }),
  ])

  return renderPage('登録確認が完了しました', 'メルマガ登録の確認が完了しました。今後のお知らせを順次お届けします。')
}
