'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { useLocale } from '@/components/locale-provider'
import { useCmsJson } from '@/lib/cms/client'
import type { VideoDetailResponse, VideoListResponse, VideoSummary, VideosPageResponse } from '@/lib/cms/types'

function youtubeEmbedUrl(videoId: string) {
  return `https://www.youtube.com/embed/${videoId}?rel=0`
}

const uiCopy = {
  ja: {
    loading: '動画ページを読み込んでいます...',
    empty: '公開中の動画がありません。',
    heroTitle: '動画とレシピ',
    heroDescription: '公開中の動画をページ内で視聴できます。',
    featuredLabel: '今月の注目',
    listTitle: '公開中の動画一覧',
    playInline: 'ページ内で再生',
    viewDetail: '詳細を見る',
    recipeTitle: '関連レシピ',
    playIcon: '▶',
  },
  'zh-CN': {
    loading: '動画ページを読み込んでいます...',
    empty: '公開中の動画がありません。',
    heroTitle: '動画とレシピ',
    heroDescription: '公開中の動画をページ内で視聴できます。',
    featuredLabel: '今月の注目',
    listTitle: '公開中の動画一覧',
    playInline: 'ページ内で再生',
    viewDetail: '詳細を見る',
    recipeTitle: '関連レシピ',
    playIcon: '▶',
  },
} as const

export default function VideosPage() {
  const { locale } = useLocale()
  const videosPage = useCmsJson<VideosPageResponse>(`/api/videos-page?locale=${encodeURIComponent(locale)}`)
  const videos = useCmsJson<VideoListResponse>(`/api/videos?locale=${encodeURIComponent(locale)}`)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [detail, setDetail] = useState<VideoDetailResponse | null>(null)
  const copy = uiCopy[locale]

  const items = videos.data?.items ?? []
  const selectedVideo = useMemo<VideoSummary | null>(() => {
    const preferredId = selectedId ?? videosPage.data?.featuredVideo?.id ?? videos.data?.featuredVideo?.id ?? items[0]?.id ?? null
    return items.find((item) => item.id === preferredId) ?? videosPage.data?.featuredVideo ?? videos.data?.featuredVideo ?? items[0] ?? null
  }, [items, selectedId, videos.data?.featuredVideo, videosPage.data?.featuredVideo])

  useEffect(() => {
    if (!selectedVideo) {
      return
    }

    let cancelled = false
    const currentVideo = selectedVideo

    async function loadDetail() {
      const response = await fetch(`/api/videos/${currentVideo.slug}?locale=${encodeURIComponent(locale)}`, { cache: 'no-store' })
      const payload = (await response.json().catch(() => null)) as VideoDetailResponse | null

      if (!cancelled && response.ok) {
        setDetail(payload)
      }
    }

    void loadDetail()
    void fetch('/api/videos/play', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ videoId: currentVideo.id }),
    })

    return () => {
      cancelled = true
    }
  }, [locale, selectedVideo])

  if (videosPage.isLoading || videos.isLoading || videosPage.error || videos.error || !selectedVideo) {
    return (
      <div className="section-space">
        <div className="container-page">
          <section className="soft-panel">
            <p className="section-copy">{videosPage.isLoading || videos.isLoading ? copy.loading : videosPage.error ?? videos.error ?? copy.empty}</p>
          </section>
        </div>
      </div>
    )
  }

  const settings = videosPage.data?.settings
  const secondary = videosPage.data?.secondaryFeaturedVideos ?? []

  return (
    <main className="section-space content-page">
      <div className="container-page space-y-20">
        <section className="content-hero">
          <div className="space-y-6">
            <p className="eyebrow">{settings?.hero.kicker ?? 'VIDEO / RECIPE'}</p>
            <h1 className="section-title">{settings?.hero.title ?? copy.heroTitle}</h1>
            <p className="section-copy max-w-2xl">{settings?.hero.description ?? copy.heroDescription}</p>
          </div>
          <div className="content-hero-visual video-photo-hero">
            <Image src={selectedVideo.thumbnailUrl ?? '/assets/home/hero/hero-video-thumbnail.webp'} alt={selectedVideo.title} fill priority sizes="(min-width: 1024px) 52vw, 100vw" />
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <div className="space-y-5">
            <div className="aspect-video overflow-hidden rounded-[1.5rem] bg-stone-950">
              <iframe
                key={selectedVideo.id}
                title={selectedVideo.title}
                src={youtubeEmbedUrl(selectedVideo.youtubeVideoId)}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            <div className="content-section-intro">
              <p className="eyebrow">{settings?.featuredSectionTitle ?? copy.featuredLabel}</p>
              <h2>{selectedVideo.title}</h2>
              <p>{detail?.video?.body ?? selectedVideo.body}</p>
            </div>
          </div>

          <aside className="soft-panel space-y-4">
            <p className="eyebrow">{copy.featuredLabel}</p>
            <button type="button" className="w-full text-left" onClick={() => setSelectedId(videosPage.data?.featuredVideo?.id ?? selectedVideo.id)}>
              <span className="block text-lg font-semibold text-stone-950">{videosPage.data?.featuredVideo?.title ?? selectedVideo.title}</span>
              <span className="mt-2 block text-sm leading-7 text-stone-600">{videosPage.data?.featuredVideo?.summary ?? selectedVideo.summary}</span>
            </button>
            {secondary.length > 0 ? (
              <div className="space-y-3 border-t border-line pt-4">
                {secondary.map((item) => (
                  <button key={item.id} type="button" className="block w-full rounded-xl border border-line bg-white p-3 text-left text-sm text-stone-700" onClick={() => setSelectedId(item.id)}>
                    {item.title}
                  </button>
                ))}
              </div>
            ) : null}
          </aside>
        </section>

        <section className="space-y-8">
          <div className="content-section-intro max-w-3xl">
            <p className="eyebrow">{settings?.listSectionTitle ?? copy.listTitle}</p>
            <h2>{settings?.listSectionTitle ?? copy.listTitle}</h2>
            {settings?.listSectionDescription ? <p>{settings.listSectionDescription}</p> : null}
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {items.map((item) => (
              <article key={item.id} className="video-theme-card">
                <button type="button" className="video-thumb-photo w-full" onClick={() => setSelectedId(item.id)}>
                  <Image src={item.thumbnailUrl ?? '/assets/home/hero/hero-video-thumbnail.webp'} alt="" fill sizes="(min-width: 768px) 24vw, 100vw" />
                  <span>{copy.playIcon}</span>
                </button>
                <div>
                  <p className="video-tag">{item.relatedBox?.title ?? 'YouTube'}</p>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <button type="button" className="cta-primary" onClick={() => setSelectedId(item.id)}>
                      {copy.playInline}
                    </button>
                    <Link href={`/videos/${item.slug}`} className="cta-secondary">
                      {copy.viewDetail}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-band">
          <div className="content-section-intro">
            <p className="eyebrow">{settings?.recipeSectionTitle ?? copy.recipeTitle}</p>
            <h2>{settings?.recipeSectionTitle ?? copy.recipeTitle}</h2>
            {settings?.recipeSectionDescription ? <p>{settings.recipeSectionDescription}</p> : null}
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {(detail?.recipes ?? []).map((recipe) => (
              <article key={recipe.id} className="quiet-card">
                <h3>{recipe.title}</h3>
                <p>{recipe.summary}</p>
              </article>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            {settings?.bottomPrimaryCtaLabel && settings.bottomPrimaryCtaHref ? (
              <Link href={settings.bottomPrimaryCtaHref} className="cta-primary">
                {settings.bottomPrimaryCtaLabel}
              </Link>
            ) : null}
            {settings?.bottomSecondaryCtaLabel && settings.bottomSecondaryCtaHref ? (
              <Link href={settings.bottomSecondaryCtaHref} className="cta-secondary">
                {settings.bottomSecondaryCtaLabel}
              </Link>
            ) : null}
          </div>
        </section>
      </div>
    </main>
  )
}
