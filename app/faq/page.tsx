'use client'

import { useMemo, useState } from 'react'
import { useLocale } from '@/components/locale-provider'
import { useCmsJson } from '@/lib/cms/client'
import type { FaqPageResponse } from '@/lib/cms/types'

const uiCopy = {
  ja: {
    loading: 'FAQを読み込んでいます...',
    empty: '公開中のFAQがありません。',
    category: 'カテゴリ',
    all: 'すべて',
    listTitle: '質問一覧',
  },
  'zh-CN': {
    loading: 'FAQを読み込んでいます...',
    empty: '公開中のFAQがありません。',
    category: 'カテゴリ',
    all: 'すべて',
    listTitle: '質問一覧',
  },
} as const

export default function FaqPage() {
  const { locale } = useLocale()
  const { data, isLoading, error } = useCmsJson<FaqPageResponse>(`/api/faq?locale=${encodeURIComponent(locale)}`)
  const [activeCategory, setActiveCategory] = useState('all')
  const copy = uiCopy[locale]

  const items = useMemo(() => {
    if (!data) {
      return []
    }

    if (activeCategory === 'all') {
      return data.items
    }

    return data.items.filter((item) => item.category === activeCategory)
  }, [activeCategory, data])

  if (isLoading || error || !data?.page) {
    return (
      <div className="section-space">
        <div className="container-page">
          <section className="soft-panel">
            <p className="section-copy">{isLoading ? copy.loading : error ?? copy.empty}</p>
          </section>
        </div>
      </div>
    )
  }

  return (
    <main className="section-space">
      <div className="container-page space-y-10">
        <section className="max-w-3xl space-y-5">
          <p className="eyebrow">{data.page.hero.kicker}</p>
          <h1 className="section-title">{data.page.hero.title}</h1>
          {data.page.hero.description ? <p className="section-copy">{data.page.hero.description}</p> : null}
        </section>

        <section className="soft-panel space-y-4">
          <p className="eyebrow">{data.page.categoryNavTitle ?? copy.category}</p>
          <div className="flex flex-wrap gap-3">
            <button type="button" className={activeCategory === 'all' ? 'cta-primary' : 'cta-secondary'} onClick={() => setActiveCategory('all')}>
              {copy.all}
            </button>
            {data.categories.map((category) => (
              <button key={category} type="button" className={activeCategory === category ? 'cta-primary' : 'cta-secondary'} onClick={() => setActiveCategory(category)}>
                {category}
              </button>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <div className="content-section-intro">
            <p className="eyebrow">{data.page.listTitle ?? copy.listTitle}</p>
            <h2>{data.page.listTitle ?? copy.listTitle}</h2>
            {data.page.listDescription ? <p>{data.page.listDescription}</p> : null}
          </div>
          {items.map((item) => (
            <details key={item.id} className="surface-card group">
              <summary className="cursor-pointer list-none text-xl font-semibold text-stone-950">{item.question}</summary>
              <p className="mt-4 text-sm leading-7 text-stone-700">{item.answer}</p>
            </details>
          ))}
        </section>
      </div>
    </main>
  )
}
