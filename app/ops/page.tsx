import { ContactSubmissionStatus, NewsletterSubscriberStatus } from '@prisma/client'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import { hasOpsSession, isOpsAuthConfigured } from '@/lib/server/ops-auth'
import { updateContactStatus } from './actions'

export const dynamic = 'force-dynamic'

function formatDate(value: Date | null | undefined) {
  if (!value) {
    return '未設定'
  }

  return new Intl.DateTimeFormat('ja-JP', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(value)
}

function statusLabel(status: ContactSubmissionStatus) {
  const labels: Record<ContactSubmissionStatus, string> = {
    NEW: '未対応',
    IN_PROGRESS: '対応中',
    RESPONDED: '返信済み',
    CLOSED: '完了',
  }

  return labels[status]
}

function subscriberStatusLabel(status: NewsletterSubscriberStatus) {
  const labels: Record<NewsletterSubscriberStatus, string> = {
    PENDING_CONFIRMATION: '確認待ち',
    SUBSCRIBED: '登録済み',
    UNSUBSCRIBED: '解除済み',
  }

  return labels[status]
}

export default async function OpsPage() {
  if (!isOpsAuthConfigured()) {
    return (
      <div className="section-space">
        <div className="container-page max-w-3xl">
          <section className="soft-panel space-y-4">
            <p className="eyebrow">Operations</p>
            <h1 className="section-title">運営画面の設定が必要です</h1>
            <p className="section-copy">`.env` に `OPS_ACCESS_TOKEN` を16文字以上で設定すると、運営画面を利用できます。</p>
          </section>
        </div>
      </div>
    )
  }

  if (!(await hasOpsSession())) {
    redirect('/ops/login')
  }

  const [totalContacts, newContacts, totalMembers, totalSubscribers, confirmedSubscribers, recentContacts, recentSubscribers, recentMembers] =
    await Promise.all([
      prisma.contactSubmission.count(),
      prisma.contactSubmission.count({
        where: {
          status: ContactSubmissionStatus.NEW,
        },
      }),
      prisma.user.count(),
      prisma.newsletterSubscriber.count(),
      prisma.newsletterSubscriber.count({
        where: {
          status: NewsletterSubscriberStatus.SUBSCRIBED,
        },
      }),
      prisma.contactSubmission.findMany({
        orderBy: {
          createdAt: 'desc',
        },
        take: 20,
      }),
      prisma.newsletterSubscriber.findMany({
        orderBy: {
          createdAt: 'desc',
        },
        take: 12,
      }),
      prisma.user.findMany({
        orderBy: {
          createdAt: 'desc',
        },
        take: 12,
        select: {
          id: true,
          email: true,
          name: true,
          nickname: true,
          phone: true,
          createdAt: true,
          lastLoginAt: true,
        },
      }),
    ])

  const metrics = [
    { label: 'お問い合わせ総数', value: totalContacts, note: `未対応 ${newContacts} 件` },
    { label: '会員登録数', value: totalMembers, note: '登録済みユーザー' },
    { label: 'メルマガ登録総数', value: totalSubscribers, note: `登録確認済み ${confirmedSubscribers} 件` },
  ]

  return (
    <div className="section-space">
      <div className="container-page space-y-10">
        <section className="flex flex-col gap-5 rounded-[2.25rem] border border-line bg-white/75 p-8 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <p className="eyebrow">Operations</p>
            <h1 className="section-title">運営ダッシュボード</h1>
            <p className="section-copy">問い合わせ、会員、メルマガ登録状況を確認し、CSVで運用チームへ共有できます。</p>
          </div>
          <form action="/api/ops/logout" method="post">
            <button className="cta-secondary" type="submit">
              ログアウト
            </button>
          </form>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {metrics.map((metric) => (
            <div key={metric.label} className="surface-card space-y-2">
              <p className="text-sm text-stone-500">{metric.label}</p>
              <strong className="block text-4xl font-semibold text-stone-950">{metric.value}</strong>
              <span className="text-sm text-stone-600">{metric.note}</span>
            </div>
          ))}
        </section>

        <section className="soft-panel space-y-6">
          <div className="space-y-2">
            <p className="eyebrow">CMS</p>
            <h2 className="text-2xl font-semibold text-stone-950">コンテンツ運用</h2>
            <p className="text-sm leading-7 text-stone-600">
              ホーム、礼盒、食譜カード、動画、ニュースなど、前台に出る内容をこの入口から更新できます。
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <Link href="/ops/content/home-settings" className="surface-card space-y-2 transition hover:border-stone-400">
              <p className="eyebrow">Home</p>
              <h3 className="text-lg font-semibold text-stone-950">Home Settings</h3>
              <p className="text-sm leading-7 text-stone-600">首頁の主役礼盒、Concept、動画導線、ニュースを更新します。</p>
            </Link>
            <Link href="/ops/content/boxes" className="surface-card space-y-2 transition hover:border-stone-400">
              <p className="eyebrow">Box</p>
              <h3 className="text-lg font-semibold text-stone-950">Boxes</h3>
              <p className="text-sm leading-7 text-stone-600">礼盒と関連する酒・食譜・動画をひとまとめで編集します。</p>
            </Link>
            <Link href="/ops/content/videos" className="surface-card space-y-2 transition hover:border-stone-400">
              <p className="eyebrow">Video</p>
              <h3 className="text-lg font-semibold text-stone-950">Videos</h3>
              <p className="text-sm leading-7 text-stone-600">YouTube 導線、QR 誘導文、動画の主役表示を管理します。</p>
            </Link>
            <Link href="/ops/content" className="surface-card space-y-2 transition hover:border-stone-400">
              <p className="eyebrow">All</p>
              <h3 className="text-lg font-semibold text-stone-950">CMS 一覧</h3>
              <p className="text-sm leading-7 text-stone-600">News、Concepts、Sakes、Recipe Cards を含む全 CMS 入口です。</p>
            </Link>
          </div>
        </section>

        <section className="soft-panel space-y-6">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-stone-950">お問い合わせ管理</h2>
              <p className="mt-2 text-sm text-stone-600">ステータス更新までこの画面で行えます。</p>
            </div>
            <Link href="/api/ops/export/contacts" className="cta-secondary">
              CSV出力
            </Link>
          </div>

          <div className="space-y-4">
            {recentContacts.length === 0 ? (
              <p className="rounded-2xl bg-white/70 px-4 py-5 text-sm text-stone-600">お問い合わせはまだありません。</p>
            ) : null}

            {recentContacts.map((item) => (
              <article key={item.id} className="rounded-[1.5rem] border border-line bg-white/80 p-5">
                <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">{statusLabel(item.status)}</span>
                      <span className="text-xs text-stone-500">{formatDate(item.createdAt)}</span>
                      <span className="text-xs text-stone-500">{item.category}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-stone-950">{item.name}</h3>
                    <p className="text-sm text-stone-600">
                      {item.email}
                      {item.company ? ` / ${item.company}` : ''}
                      {item.phone ? ` / ${item.phone}` : ''}
                    </p>
                    <p className="max-w-3xl whitespace-pre-wrap text-sm leading-7 text-stone-700">{item.message}</p>
                  </div>

                  <form action={updateContactStatus} className="flex min-w-52 gap-2">
                    <input type="hidden" name="id" value={item.id} />
                    <select name="status" defaultValue={item.status} className="field-shell">
                      {Object.values(ContactSubmissionStatus).map((status) => (
                        <option key={status} value={status}>
                          {statusLabel(status)}
                        </option>
                      ))}
                    </select>
                    <button type="submit" className="cta-primary shrink-0">
                      更新
                    </button>
                  </form>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="soft-panel space-y-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-2xl font-semibold text-stone-950">メルマガ登録</h2>
              <Link href="/api/ops/export/newsletter" className="cta-secondary">
                CSV出力
              </Link>
            </div>
            <div className="space-y-3">
              {recentSubscribers.length === 0 ? <p className="text-sm text-stone-600">登録はまだありません。</p> : null}
              {recentSubscribers.map((item) => (
                <div key={item.id} className="rounded-2xl border border-line bg-white/75 px-4 py-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <strong className="text-sm text-stone-950">{item.email}</strong>
                    <span className="rounded-full bg-stone-100 px-3 py-1 text-xs text-stone-600">{subscriberStatusLabel(item.status)}</span>
                  </div>
                  <p className="mt-2 text-xs text-stone-500">
                    登録: {formatDate(item.createdAt)} / 確認: {formatDate(item.confirmedAt)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="soft-panel space-y-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-2xl font-semibold text-stone-950">会員登録</h2>
              <Link href="/api/ops/export/users" className="cta-secondary">
                CSV出力
              </Link>
            </div>
            <div className="space-y-3">
              {recentMembers.length === 0 ? <p className="text-sm text-stone-600">会員登録はまだありません。</p> : null}
              {recentMembers.map((item) => (
                <div key={item.id} className="rounded-2xl border border-line bg-white/75 px-4 py-3">
                  <strong className="text-sm text-stone-950">{item.nickname || item.name || item.email}</strong>
                  <p className="mt-1 text-sm text-stone-600">{item.email}</p>
                  <p className="mt-2 text-xs text-stone-500">
                    登録: {formatDate(item.createdAt)} / 最終ログイン: {formatDate(item.lastLoginAt)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
