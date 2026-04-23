import Link from 'next/link'
import type { CmsResourceKey } from '@/lib/server/cms-admin'

const cmsResourceMeta: Record<CmsResourceKey, { label: string; description: string }> = {
  news: { label: 'お知らせ', description: '公開情報と更新記事を管理します。' },
  concepts: { label: 'コンセプト', description: 'ホームや導線で使うサービス説明を管理します。' },
  boxes: { label: 'ギフトボックス', description: '箱、酒、レシピ、動画の関連付けを管理します。' },
  sakes: { label: '日本酒', description: '日本酒の名称、酒蔵、味わい、説明を管理します。' },
  recipes: { label: 'レシピカード', description: 'レシピカードと主動画の関連付けを管理します。' },
  videos: { label: '動画', description: 'YouTube動画、説明、CTA、公開状態を管理します。' },
  'service-page': { label: 'サービスページ', description: 'サービス概要ページの固定セクションを管理します。' },
  'experience-page': { label: '体験ページ', description: '体験詳細ページの固定セクションを管理します。' },
  'video-page-settings': { label: '動画ページ設定', description: '動画ページのヘッダーと月度推薦枠を管理します。' },
  faq: { label: 'FAQ項目', description: 'FAQの質問、回答、カテゴリ、ホーム表示を管理します。' },
  'faq-page': { label: 'FAQページ', description: 'FAQページ全体の見出しとホーム用文言を管理します。' },
}

export default function OpsContentIndexPage() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      <Link href="/ops/content/home-settings" className="surface-card space-y-3 transition hover:border-stone-400">
        <p className="eyebrow">Home</p>
        <h2 className="text-xl font-semibold text-stone-950">Home Settings</h2>
        <p className="text-sm leading-7 text-stone-600">ホームのHero、主役ボックス、注目動画、ニュース、CTAを管理します。</p>
      </Link>
      {Object.entries(cmsResourceMeta).map(([resource, meta]) => (
        <Link key={resource} href={`/ops/content/${resource}`} className="surface-card space-y-3 transition hover:border-stone-400">
          <p className="eyebrow">Content</p>
          <h2 className="text-xl font-semibold text-stone-950">{meta.label}</h2>
          <p className="text-sm leading-7 text-stone-600">{meta.description}</p>
        </Link>
      ))}
    </div>
  )
}
