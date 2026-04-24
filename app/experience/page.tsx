'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLocale } from '@/components/locale-provider'
import { useCmsJson } from '@/lib/cms/client'
import type { ExperiencePageResponse } from '@/lib/cms/types'

const fallbackCopy = {
  ja: {
    loading: '体験ページを読み込んでいます...',
    empty: '公開中の体験ページがありません。',
    recipeCardAlt: 'レシピカード',
    journeyFallback: '体験の流れ',
  },
  'zh-CN': {
    loading: '体験ページを読み込んでいます...',
    empty: '公開中の体験ページがありません。',
    recipeCardAlt: 'レシピカード',
    journeyFallback: '体験の流れ',
  },
} as const

export default function ExperiencePage() {
  const { locale } = useLocale()
  const { data, isLoading, error } = useCmsJson<ExperiencePageResponse>(`/api/pages/experience?locale=${encodeURIComponent(locale)}`)
  const copy = fallbackCopy[locale]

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

  const page = data.page

  return (
    <main className="section-space content-page">
      <div className="container-page space-y-20">
        <section className="content-hero">
          <div className="space-y-6">
            <p className="eyebrow">{page.hero.kicker}</p>
            <h1 className="section-title">{page.hero.title}</h1>
            {page.hero.subtitle ? <p className="section-copy max-w-2xl">{page.hero.subtitle}</p> : null}
            <p className="section-copy max-w-2xl">{page.shortIntro}</p>
            <div className="flex flex-wrap gap-3">
              {page.cta.primaryLabel && page.cta.primaryHref ? (
                <Link href={page.cta.primaryHref} className="cta-primary">
                  {page.cta.primaryLabel}
                </Link>
              ) : null}
              {page.cta.secondaryLabel && page.cta.secondaryHref ? (
                <Link href={page.cta.secondaryHref} className="cta-secondary">
                  {page.cta.secondaryLabel}
                </Link>
              ) : null}
            </div>
          </div>
          <div className="content-hero-visual experience-photo-visual">
            <Image src={page.hero.imageUrl ?? '/assets/home/hero/hero-main.webp'} alt={page.hero.title} fill sizes="(min-width: 1024px) 52vw, 100vw" />
            <div className="experience-story-card">
              <Image src="/assets/home/box/box-recipe-card.webp" alt={copy.recipeCardAlt} fill sizes="220px" />
            </div>
          </div>
        </section>

        <section className="content-band">
          <div className="content-section-intro">
            <p className="eyebrow">JOURNEY</p>
            <h2>{page.sections[0]?.title ?? copy.journeyFallback}</h2>
            <p>{page.sections[0]?.lead ?? page.shortIntro}</p>
          </div>
          <div className="experience-timeline">
            {page.sections.flatMap((section) => section.items.slice(0, 1)).map((item, index) => (
              <article key={`${item.title}-${index}`} className="timeline-card">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{item.title}</h3>
                {item.summary ? <p>{item.summary}</p> : null}
              </article>
            ))}
          </div>
        </section>

        {page.sections.map((section, index) => (
          <section key={section.key} className={index % 2 === 0 ? 'grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start' : 'content-band'}>
            <div className="content-section-intro">
              <p className="eyebrow">{section.title}</p>
              <h2>{section.title}</h2>
              {section.lead ? <p>{section.lead}</p> : null}
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {section.items.map((item) => (
                <article key={item.title} className="editorial-card scene-card">
                  <h3>{item.title}</h3>
                  {item.summary ? <p>{item.summary}</p> : null}
                </article>
              ))}
            </div>
          </section>
        ))}

        {(page.cta.title || page.cta.description) && (
          <section className="soft-panel space-y-5">
            {page.cta.title ? <h2 className="text-2xl font-semibold text-stone-950">{page.cta.title}</h2> : null}
            {page.cta.description ? <p className="section-copy">{page.cta.description}</p> : null}
            <div className="flex flex-wrap gap-3">
              {page.cta.primaryLabel && page.cta.primaryHref ? (
                <Link href={page.cta.primaryHref} className="cta-primary">
                  {page.cta.primaryLabel}
                </Link>
              ) : null}
              {page.cta.secondaryLabel && page.cta.secondaryHref ? (
                <Link href={page.cta.secondaryHref} className="cta-secondary">
                  {page.cta.secondaryLabel}
                </Link>
              ) : null}
            </div>
          </section>
        )}
      </div>
    </main>
  )
}
