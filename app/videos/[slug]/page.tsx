'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useLocale } from '@/components/locale-provider'
import { useCmsJson } from '@/lib/cms/client'
import type { VideoDetailResponse } from '@/lib/cms/types'

const pageCopy = {
  ja: {
    loading: '動画詳細を読み込んでいます...',
    error: '動画詳細の読み込みに失敗しました。',
    notFound: '対象の動画が見つかりません。',
    recipeTitle: '関連するレシピカード',
    backToVideos: '動画一覧へ戻る',
    backToBox: 'ギフトボックス詳細を見る',
    youtube: 'YouTube を開く',
    qrTitle: 'QR 導線',
    qrFallback: 'QR からこの動画詳細へ進み、YouTube を再生します。',
    pairingTitle: 'ペアリング',
    pairingFallback: 'この動画に対応する料理と日本酒の合わせ方を説明します。',
    themeTitle: 'テーマ',
    relatedBoxTitle: '関連ギフトボックス',
    relatedBoxFallback: '関連ギフトボックスは未設定です。',
    emptyRecipes: '関連するレシピカードはまだありません。',
  },
  'zh-CN': {
    loading: '動画詳細を読み込んでいます...',
    error: '動画詳細の読み込みに失敗しました。',
    notFound: '対象の動画が見つかりません。',
    recipeTitle: '関連するレシピカード',
    backToVideos: '動画一覧へ戻る',
    backToBox: 'ギフトボックス詳細を見る',
    youtube: 'YouTube を開く',
    qrTitle: 'QR 導線',
    qrFallback: 'QR からこの動画詳細へ進み、YouTube を再生します。',
    pairingTitle: 'ペアリング',
    pairingFallback: 'この動画に対応する料理と日本酒の合わせ方を説明します。',
    themeTitle: 'テーマ',
    relatedBoxTitle: '関連ギフトボックス',
    relatedBoxFallback: '関連ギフトボックスは未設定です。',
    emptyRecipes: '関連するレシピカードはまだありません。',
  },
} as const

export default function VideoDetailPage() {
  const params = useParams<{ slug: string }>()
  const { locale } = useLocale()
  const copy = pageCopy[locale]
  const { data, isLoading, error } = useCmsJson<VideoDetailResponse>(`/api/videos/${params.slug}?locale=${encodeURIComponent(locale)}`)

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

  if (!data.video) {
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

  const { video } = data
  const embedUrl = `https://www.youtube.com/embed/${video.youtubeVideoId}?rel=0`

  return (
    <main className="section-space content-page">
      <div className="container-page space-y-10">
        <section className="content-hero">
          <div className="space-y-6">
            <p className="eyebrow">VIDEO DETAIL</p>
            <h1 className="section-title">{video.title}</h1>
            <p className="section-copy max-w-2xl">{video.summary}</p>
            <div className="flex flex-wrap gap-3">
              <a href={video.youtubeUrl} target="_blank" rel="noreferrer" className="cta-primary">
                {copy.youtube}
              </a>
              <Link href="/videos" className="cta-secondary">
                {copy.backToVideos}
              </Link>
              {video.relatedBox ? (
                <Link href={`/boxes/${video.relatedBox.slug}`} className="cta-secondary">
                  {copy.backToBox}
                </Link>
              ) : null}
            </div>
          </div>
          <div className="video-detail-player">
            <iframe
              title={video.title}
              src={embedUrl}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="content-band">
            <div className="content-section-intro">
              <p className="eyebrow">STORY</p>
              <h2>{video.relatedBox?.title ?? video.title}</h2>
              <p>{video.body}</p>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <article className="editorial-card">
                <h3>{copy.qrTitle}</h3>
                <p>{video.qrGuidance ?? copy.qrFallback}</p>
              </article>
              <article className="editorial-card">
                <h3>{copy.pairingTitle}</h3>
                <p>{video.pairingNotes ?? copy.pairingFallback}</p>
              </article>
              <article className="editorial-card">
                <h3>{copy.themeTitle}</h3>
                <p>{video.storyTheme ?? video.summary}</p>
              </article>
              <article className="editorial-card">
                <h3>{copy.relatedBoxTitle}</h3>
                <p>{video.relatedBox?.title ?? copy.relatedBoxFallback}</p>
              </article>
            </div>
          </div>

          <div className="space-y-6">
            <div className="conversion-photo-card conversion-photo-card-small">
              <Image src={video.thumbnailUrl ?? '/assets/home/hero/hero-video-thumbnail.webp'} alt={video.title} fill sizes="(min-width: 1024px) 32vw, 100vw" />
              <div className="conversion-photo-copy">
                <span>Video</span>
                <strong>{video.title}</strong>
              </div>
            </div>

            <section className="soft-panel space-y-4">
              <p className="eyebrow">{copy.recipeTitle}</p>
              <div className="space-y-3">
                {data.recipes.length === 0 ? <p className="text-sm text-stone-600">{copy.emptyRecipes}</p> : null}
                {data.recipes.map((recipe) => (
                  <article key={recipe.id} className="rounded-xl border border-line bg-white/80 p-4">
                    <h3 className="text-lg font-semibold text-stone-950">{recipe.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-stone-600">{recipe.summary}</p>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </section>
      </div>
    </main>
  )
}
