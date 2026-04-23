import Link from 'next/link'
import Image from 'next/image'
import { getCurrentUser } from '@/lib/server/session'

export const dynamic = 'force-dynamic'

export default async function MyPage() {
  const user = await getCurrentUser()

  if (!user) {
    return (
      <div className="section-space">
        <div className="container-page max-w-3xl">
          <div className="soft-panel grid gap-6 md:grid-cols-[1fr_0.85fr] md:items-center">
            <div className="space-y-5">
              <span className="inline-flex w-fit rounded-full border border-stone-300 px-3 py-1 text-xs font-semibold tracking-[0.18em] text-stone-600">
                会員専用
              </span>
              <h1 className="text-3xl font-semibold text-stone-950">マイページの閲覧にはログインが必要です。</h1>
              <p className="section-copy">
                会員登録後にログインすると、登録情報の確認や今後追加される会員向け案内を利用できます。
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/login?next=/mypage"
                  className="inline-flex items-center justify-center rounded-full bg-stone-950 px-5 py-3 text-sm font-medium text-white transition hover:bg-stone-800"
                >
                  ログインページへ
                </Link>
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center rounded-full border border-stone-300 px-5 py-3 text-sm font-medium text-stone-900 transition hover:border-stone-500"
                >
                  新規会員登録
                </Link>
              </div>
            </div>
            <div className="conversion-photo-card conversion-photo-card-small">
              <Image
                src="/assets/home/box/box-recipe-card.webp"
                alt="レシピカードとQRコードで動画へつながる会員体験"
                fill
                sizes="(min-width: 768px) 32vw, 100vw"
                className="conversion-photo-image"
              />
            </div>
          </div>
        </div>
      </div>
    )
  }

  const displayName = user.nickname || user.name || user.displayName || '未設定'

  return (
    <div className="section-space">
      <div className="container-page max-w-4xl space-y-6">
        <section className="soft-panel space-y-4">
          <div className="grid gap-6 md:grid-cols-[1fr_0.65fr] md:items-center">
            <div className="space-y-4">
              <span className="inline-flex w-fit rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-semibold tracking-[0.18em] text-amber-700">
                ログイン済み
              </span>
              <h1 className="text-3xl font-semibold text-stone-950">マイページ</h1>
              <p className="section-copy">
                第一版では会員基盤の初期機能を提供し、今後この画面に視聴履歴、会員向け案内、メールマガジン設定などを追加できる構成にしています。
              </p>
            </div>
            <div className="conversion-photo-card conversion-photo-card-small">
              <Image
                src="/assets/home/box/box-recipe-card.webp"
                alt="会員向けレシピカードと動画導線"
                fill
                sizes="(min-width: 768px) 28vw, 100vw"
                className="conversion-photo-image"
              />
            </div>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <div className="soft-panel space-y-3">
            <h2 className="text-xl font-semibold text-stone-950">登録情報</h2>
            <dl className="space-y-2 text-sm text-stone-700">
              <div className="flex items-center justify-between gap-4 border-b border-stone-200 pb-2">
                <dt>表示名</dt>
                <dd>{displayName}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-b border-stone-200 pb-2">
                <dt>お名前</dt>
                <dd>{user.name || '未設定'}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-b border-stone-200 pb-2">
                <dt>メールアドレス</dt>
                <dd>{user.email}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-b border-stone-200 pb-2">
                <dt>ニックネーム</dt>
                <dd>{user.nickname || '未設定'}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt>電話番号</dt>
                <dd>{user.phone || '未設定'}</dd>
              </div>
            </dl>
          </div>

          <div className="soft-panel space-y-3">
            <h2 className="text-xl font-semibold text-stone-950">今後追加される機能</h2>
            <ul className="space-y-2 text-sm text-stone-700">
              <li>会員向け動画とレシピの閲覧履歴</li>
              <li>配送頻度やスキップ案内の確認</li>
              <li>メールマガジン配信設定とお知らせ管理</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  )
}
