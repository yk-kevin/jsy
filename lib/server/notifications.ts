import type { ContactSubmission } from '@prisma/client'
import { sendMail } from '@/lib/server/mailer'

type ContactNotificationInput = Pick<
  ContactSubmission,
  'id' | 'createdAt' | 'name' | 'email' | 'category' | 'company' | 'phone' | 'message' | 'sourcePage' | 'locale'
>

function formatDateTime(value: Date) {
  return new Intl.DateTimeFormat('ja-JP', {
    timeZone: 'Asia/Tokyo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(value)
}

export function createNewsletterConfirmationUrl(request: Request, token: string) {
  const baseUrl = process.env.APP_URL || new URL(request.url).origin
  const confirmationUrl = new URL('/api/newsletter/confirm', baseUrl)
  confirmationUrl.searchParams.set('token', token)

  return confirmationUrl.toString()
}

export async function sendNewsletterConfirmationEmail(params: {
  request: Request
  email: string
  token: string
  expiresAt: Date
}) {
  const confirmationUrl = createNewsletterConfirmationUrl(params.request, params.token)
  const expiresAtText = formatDateTime(params.expiresAt)
  const result = await sendMail({
    to: {
      email: params.email,
    },
    subject: '【Gift Box Service】メールマガジン登録のご確認',
    text: [
      'Gift Box Service のメールマガジン登録を受け付けました。',
      '',
      '以下の確認リンクを開いて登録を完了してください。',
      confirmationUrl,
      '',
      `有効期限: ${expiresAtText}（日本時間）`,
      '',
      'このメールに覚えがない場合は、そのまま破棄してください。',
    ].join('\n'),
    html: [
      '<p>Gift Box Service のメールマガジン登録を受け付けました。</p>',
      '<p>以下の確認リンクを開いて登録を完了してください。</p>',
      `<p><a href="${confirmationUrl}">${confirmationUrl}</a></p>`,
      `<p>有効期限: ${expiresAtText}（日本時間）</p>`,
      '<p>このメールに覚えがない場合は、そのまま破棄してください。</p>',
    ].join(''),
  })

  return {
    ...result,
    confirmationUrl,
  }
}

export async function sendContactNotificationEmail(submission: ContactNotificationInput) {
  const opsEmail = process.env.OPS_NOTIFICATION_EMAIL?.trim()

  if (!opsEmail) {
    return {
      provider: 'disabled' as const,
      delivered: false,
    }
  }

  return sendMail({
    to: {
      email: opsEmail,
    },
    replyTo: {
      email: submission.email,
      name: submission.name,
    },
    subject: `【お問い合わせ】${submission.category} / ${submission.name}`,
    text: [
      '新しいお問い合わせを受け付けました。',
      '',
      `受付日時: ${formatDateTime(submission.createdAt)}（日本時間）`,
      `ID: ${submission.id}`,
      `お名前: ${submission.name}`,
      `メールアドレス: ${submission.email}`,
      `種別: ${submission.category}`,
      `会社名: ${submission.company || '未入力'}`,
      `電話番号: ${submission.phone || '未入力'}`,
      `流入ページ: ${submission.sourcePage || '未設定'}`,
      `ロケール: ${submission.locale || 'ja'}`,
      '',
      'お問い合わせ内容',
      submission.message,
      '',
      '運営画面からステータス更新とCSV出力が可能です。',
    ].join('\n'),
  })
}
