'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLocale } from '@/components/locale-provider'
import { useCmsJson } from '@/lib/cms/client'
import type { ServicePageResponse } from '@/lib/cms/types'

const fallbackCopy = {
  ja: {
    loading: 'サービス内容を読み込んでいます...',
    empty: '公開中のサービスページがありません。',
  },
  'zh-CN': {
    loading: 'サービス内容を読み込んでいます...',
    empty: '公開中のサービスページがありません。',
  },
} as const

export default function ServicePage() {
  const { locale } = useLocale()
  const { data, isLoading, error } = useCmsJson<ServicePageResponse>(`/api/pages/service?locale=${encodeURIComponent(locale)}`)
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
          <div className="content-hero-visual content-photo-collage">
            <Image src={page.hero.imageUrl ?? '/assets/home/box/box-sake.webp'} alt={page.hero.title} fill sizes="(min-width: 1024px) 52vw, 100vw" />
          </div>
        </section>

        <section className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-start">
          <div className="content-section-intro">
            <p className="eyebrow">{page.composition.title}</p>
            <h2>{page.composition.title}</h2>
            {page.composition.lead ? <p>{page.composition.lead}</p> : null}
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {page.composition.items.map((item) => (
              <article key={item.title} className="editorial-card">
                <span>{item.label}</span>
                <h3>{item.title}</h3>
                {item.summary ? <p>{item.summary}</p> : null}
              </article>
            ))}
          </div>
        </section>

        <section className="content-band">
          <div className="content-section-intro">
            <p className="eyebrow">{page.flow.title}</p>
            <h2>{page.flow.title}</h2>
            {page.flow.lead ? <p>{page.flow.lead}</p> : null}
          </div>
          <div className="experience-timeline">
            {page.flow.steps.map((item) => (
              <article key={`${item.step}-${item.title}`} className="timeline-card">
                <span>{item.step}</span>
                <h3>{item.title}</h3>
                {item.summary ? <p>{item.summary}</p> : null}
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-start">
          <div className="content-section-intro">
            <p className="eyebrow">{page.mechanism.title}</p>
            <h2>{page.mechanism.title}</h2>
            {page.mechanism.lead ? <p>{page.mechanism.lead}</p> : null}
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {page.mechanism.items.map((item) => (
              <article key={item.title} className="quiet-card">
                <h3>{item.title}</h3>
                {item.summary ? <p>{item.summary}</p> : null}
              </article>
            ))}
          </div>
        </section>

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
