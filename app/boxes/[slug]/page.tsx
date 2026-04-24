'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useLocale } from '@/components/locale-provider'
import { useCmsJson } from '@/lib/cms/client'
import type { BoxDetailResponse } from '@/lib/cms/types'

const pageCopy = {
  ja: {
    loading: 'ギフトボックス詳細を読み込んでいます...',
    error: 'ギフトボックス詳細の読み込みに失敗しました。',
    notFound: '対象のギフトボックスが見つかりません。',
    sakeTitle: '主役の日本酒',
    recipeTitle: 'レシピカード',
    videoTitle: '動画導線',
    backToVideos: '動画一覧へ',
    emptySake: '主役の日本酒はまだ設定されていません。',
    emptyRecipe: 'レシピカードはまだ設定されていません。',
    emptyVideo: '動画導線はまだ設定されていません。',
  },
  'zh-CN': {
    loading: 'ギフトボックス詳細を読み込んでいます...',
    error: 'ギフトボックス詳細の読み込みに失敗しました。',
    notFound: '対象のギフトボックスが見つかりません。',
    sakeTitle: '主役の日本酒',
    recipeTitle: 'レシピカード',
    videoTitle: '動画導線',
    backToVideos: '動画一覧へ',
    emptySake: '主役の日本酒はまだ設定されていません。',
    emptyRecipe: 'レシピカードはまだ設定されていません。',
    emptyVideo: '動画導線はまだ設定されていません。',
  },
} as const

export default function BoxDetailPage() {
  const params = useParams<{ slug: string }>()
  const { locale } = useLocale()
  const copy = pageCopy[locale]
  const { data, isLoading, error } = useCmsJson<BoxDetailResponse>(`/api/boxes/${params.slug}?locale=${encodeURIComponent(locale)}`)

  if (isLoading) {
    return (
      <div className="section-space">
        <div className="container-page">
          <section className="soft-panel">
            <p className="section-copy">{copy.loading}</p>
          </section>
        </div>
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="section-space">
        <div className="container-page">
          <section className="soft-panel">
            <p className="section-copy">{error ?? copy.error}</p>
          </section>
        </div>
      </div>
    )
  }

  if (!data.box) {
    return (
      <div className="section-space">
        <div className="container-page">
          <section className="soft-panel">
            <p className="section-copy">{copy.notFound}</p>
          </section>
        </div>
      </div>
    )
  }

  const { box } = data

  return (
    <main className="section-space content-page">
      <div className="container-page space-y-16">
        <section className="content-hero">
          <div className="space-y-6">
            <p className="eyebrow">{box.homeBadge ?? 'BOX DETAIL'}</p>
            <h1 className="section-title">{box.homeTitle ?? box.title}</h1>
            <p className="section-copy max-w-2xl">{box.homeSummary ?? box.description}</p>
            <div className="flex flex-wrap gap-3">
              {box.primaryCtaLabel && box.primaryCtaLink ? (
                <Link href={box.primaryCtaLink} className="cta-primary">
                  {box.primaryCtaLabel}
                </Link>
              ) : null}
              {box.secondaryCtaLabel && box.secondaryCtaLink ? (
                <Link href={box.secondaryCtaLink} className="cta-secondary">
                  {box.secondaryCtaLabel}
                </Link>
              ) : null}
            </div>
          </div>
          <div className="content-hero-visual">
            <Image src={box.heroImageUrl ?? box.coverImageUrl ?? '/assets/home/hero/hero-main.webp'} alt={box.title} fill priority sizes="(min-width: 1024px) 52vw, 100vw" />
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-3">
          <article className="surface-card">
            <p className="eyebrow">{copy.sakeTitle}</p>
            <h2 className="mt-3 text-2xl font-semibold text-stone-950">{box.sakes[0]?.name ?? '-'}</h2>
            <p className="mt-3 text-sm leading-7 text-stone-600">{box.sakes[0]?.description ?? copy.emptySake}</p>
          </article>
          <article className="surface-card">
            <p className="eyebrow">{copy.recipeTitle}</p>
            <h2 className="mt-3 text-2xl font-semibold text-stone-950">{box.recipes[0]?.title ?? '-'}</h2>
            <p className="mt-3 text-sm leading-7 text-stone-600">{box.recipes[0]?.summary ?? copy.emptyRecipe}</p>
          </article>
          <article className="surface-card">
            <p className="eyebrow">{copy.videoTitle}</p>
            <h2 className="mt-3 text-2xl font-semibold text-stone-950">{box.videos[0]?.title ?? '-'}</h2>
            <p className="mt-3 text-sm leading-7 text-stone-600">{box.videos[0]?.summary ?? copy.emptyVideo}</p>
          </article>
        </section>

        <section className="content-band">
          <div className="content-section-intro">
            <p className="eyebrow">DETAIL</p>
            <h2>{box.title}</h2>
            <p>{box.description}</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {box.sakes.map((item) => (
              <article key={item.id} className="editorial-card">
                <h3>{item.name}</h3>
                <p>{item.pairingNotes ?? item.description}</p>
              </article>
            ))}
            {box.recipes.map((item) => (
              <article key={item.id} className="editorial-card">
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                {item.primaryVideoSlug ? (
                  <Link href={`/videos/${item.primaryVideoSlug}`} className="mt-4 inline-flex text-sm font-semibold text-stone-900 underline">
                    {item.primaryVideoTitle ?? copy.backToVideos}
                  </Link>
                ) : null}
              </article>
            ))}
            {box.videos.map((item) => (
              <article key={item.id} className="editorial-card">
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <Link href={`/videos/${item.slug}`} className="mt-4 inline-flex text-sm font-semibold text-stone-900 underline">
                  {copy.backToVideos}
                </Link>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
