import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { ContentStatus } from '@prisma/client'
import { getCmsList, isCmsResourceKey, type CmsResourceKey } from '@/lib/server/cms-admin'

const resourceMeta: Record<CmsResourceKey, { label: string; singularLabel: string; singleton?: boolean }> = {
  news: { label: 'お知らせ', singularLabel: 'お知らせ' },
  concepts: { label: 'コンセプト', singularLabel: 'コンセプト' },
  boxes: { label: 'ギフトボックス', singularLabel: 'ギフトボックス' },
  sakes: { label: '日本酒', singularLabel: '日本酒' },
  recipes: { label: 'レシピカード', singularLabel: 'レシピカード' },
  videos: { label: '動画', singularLabel: '動画' },
  'service-page': { label: 'サービスページ', singularLabel: 'サービスページ', singleton: true },
  'experience-page': { label: '体験ページ', singularLabel: '体験ページ', singleton: true },
  'video-page-settings': { label: '動画ページ設定', singularLabel: '動画ページ設定', singleton: true },
  faq: { label: 'FAQ項目', singularLabel: 'FAQ項目' },
  'faq-page': { label: 'FAQページ', singularLabel: 'FAQページ', singleton: true },
}

function getItemTitle(item: any) {
  return item.titleJa || item.nameJa || item.questionJa || item.heroTitleJa || item.internalName || item.slug || item.id
}

export default async function OpsContentListPage({
  params,
  searchParams,
}: {
  params: Promise<{ resource: string }>
  searchParams: Promise<{ q?: string; status?: ContentStatus | 'ALL' }>
}) {
  const { resource } = await params

  if (!isCmsResourceKey(resource)) {
    notFound()
  }

  const resolvedSearchParams = await searchParams
  const items = await getCmsList(resource, resolvedSearchParams)
  const meta = resourceMeta[resource]
  const createHref = `/ops/content/${resource}/new`
  const singletonEditHref = meta.singleton && items[0] ? `/ops/content/${resource}/${items[0].id}` : createHref

  return (
    <div className="space-y-6">
      <section className="soft-panel space-y-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <p className="eyebrow">Content List</p>
            <h2 className="text-2xl font-semibold text-stone-950">{meta.label}</h2>
          </div>
          <Link href={meta.singleton ? singletonEditHref : createHref} className="cta-primary">
            {meta.singleton ? '編集する' : '新規作成'}
          </Link>
        </div>

        {!meta.singleton ? (
          <form className="grid gap-3 md:grid-cols-[1fr_12rem_auto]">
            <input name="q" defaultValue={resolvedSearchParams.q ?? ''} placeholder="検索" className="field-shell" />
            <select name="status" defaultValue={resolvedSearchParams.status ?? 'ALL'} className="field-shell">
              <option value="ALL">ALL</option>
              <option value="DRAFT">DRAFT</option>
              <option value="PUBLISHED">PUBLISHED</option>
              <option value="ARCHIVED">ARCHIVED</option>
            </select>
            <button type="submit" className="cta-secondary">
              絞り込む
            </button>
          </form>
        ) : null}
      </section>

      <section className="soft-panel space-y-4">
        {items.length === 0 ? <p className="text-sm text-stone-600">まだデータがありません。</p> : null}
        {items.map((item: any) => (
          <article key={item.id} className="rounded-[1.5rem] border border-line bg-white/80 p-5">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                  <span className="rounded-full bg-stone-100 px-3 py-1 text-stone-600">{item.status}</span>
                  {item.slug ? <span>{item.slug}</span> : null}
                  {item.category ? <span>{item.category}</span> : null}
                  {item.publishedAt ? <span>{new Date(item.publishedAt).toLocaleString('ja-JP')}</span> : null}
                </div>
                <h3 className="text-lg font-semibold text-stone-950">{getItemTitle(item)}</h3>
                {resource === 'boxes' ? (
                  <p className="text-sm text-stone-600">
                    酒 {item.boxSakes.length} 件 / レシピ {item.boxRecipes.length} 件 / 動画 {item.boxVideos.length} 件
                  </p>
                ) : resource === 'recipes' ? (
                  <p className="text-sm text-stone-600">{item.primaryVideoId ? '主動画が設定されています。' : '主動画は未設定です。'}</p>
                ) : resource === 'faq' ? (
                  <p className="text-sm text-stone-600">
                    {item.showOnHome ? 'ホーム表示' : 'ホーム非表示'} / {item.featured ? '注目' : '通常'}
                  </p>
                ) : null}
              </div>
              <div className="flex gap-3">
                <Link href={`/ops/content/${resource}/${item.id}`} className="cta-secondary">
                  編集
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}
