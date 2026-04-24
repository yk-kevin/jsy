'use client'

import Image from 'next/image'
import Link from 'next/link'
import { FormEvent, useState } from 'react'
import { FormStatus } from '@/components/form-status'
import { useLocale } from '@/components/locale-provider'
import { useCmsJson } from '@/lib/cms/client'
import type { HomePageResponse } from '@/lib/cms/types'

type ApiErrorShape = {
  error?: {
    fieldErrors?: Record<string, string[] | undefined>
    formErrors?: string[]
  }
  message?: string
}

function youtubeEmbedUrl(videoId: string) {
  return `https://www.youtube.com/embed/${videoId}?rel=0`
}

const uiCopy = {
  ja: {
    loading: 'コンテンツを読み込んでいます...',
    loadError: 'ホーム内容の読み込みに失敗しました。',
    newsKicker: 'NEWS',
    conceptKicker: 'CONCEPT',
    featuredKicker: 'MONTHLY BOX',
    featuredContentsTitle: 'このギフトボックスで体験できること',
    featuredContentsDescription: '主役の日本酒、レシピカード、動画導線をひとつの流れとして見せます。',
    featuredSakes: '主役の日本酒',
    featuredRecipes: 'レシピカード',
    featuredVideos: '動画導線',
    recommendedKicker: 'RECOMMENDED BOXES',
    recommendedTitle: 'おすすめのギフトボックス',
    newsletterKicker: 'NEWSLETTER',
    newsletterTitle: '次のテーマと公開動画の更新を受け取る',
    newsletterDescription: '次回の主役ギフトボックスと動画導線の更新をメールでお知らせします。',
    newsletterLabel: 'メールアドレス',
    newsletterPlaceholder: 'sample@example.com',
    newsletterConsent: 'メール配信と利用規約に同意します。',
    newsletterSubmitIdle: 'ニュースレターに登録する',
    newsletterSubmitPending: '登録処理中です...',
    newsletterSuccess: '登録を受け付けました。確認メールをご確認ください。',
    newsletterError: 'ニュースレター登録に失敗しました。入力内容をご確認ください。',
    featuredVideoFallback: '注目動画は準備中です。',
    newsTitle: 'ニュース',
    detailLabel: '詳細を見る',
    themeLabel: 'テーマ',
    regionLabel: '地域',
    primarySakeLabel: '主役の日本酒',
    videoFlowLabel: '動画導線',
    watchVideo: '動画を見る',
    viewExperienceFlow: '体験の流れを見る',
    contactFallback: 'お問い合わせ',
    faqTitle: 'よくある質問',
    playIcon: '▶',
  },
  'zh-CN': {
    loading: 'コンテンツを読み込んでいます...',
    loadError: 'ホーム内容の読み込みに失敗しました。',
    newsKicker: 'NEWS',
    conceptKicker: 'CONCEPT',
    featuredKicker: 'MONTHLY BOX',
    featuredContentsTitle: 'このギフトボックスで体験できること',
    featuredContentsDescription: '主役の日本酒、レシピカード、動画導線をひとつの流れとして見せます。',
    featuredSakes: '主役の日本酒',
    featuredRecipes: 'レシピカード',
    featuredVideos: '動画導線',
    recommendedKicker: 'RECOMMENDED BOXES',
    recommendedTitle: 'おすすめのギフトボックス',
    newsletterKicker: 'NEWSLETTER',
    newsletterTitle: '次のテーマと公開動画の更新を受け取る',
    newsletterDescription: '次回の主役ギフトボックスと動画導線の更新をメールでお知らせします。',
    newsletterLabel: 'メールアドレス',
    newsletterPlaceholder: 'sample@example.com',
    newsletterConsent: 'メール配信と利用規約に同意します。',
    newsletterSubmitIdle: 'ニュースレターに登録する',
    newsletterSubmitPending: '登録処理中です...',
    newsletterSuccess: '登録を受け付けました。確認メールをご確認ください。',
    newsletterError: 'ニュースレター登録に失敗しました。入力内容をご確認ください。',
    featuredVideoFallback: '注目動画は準備中です。',
    newsTitle: 'ニュース',
    detailLabel: '詳細を見る',
    themeLabel: 'テーマ',
    regionLabel: '地域',
    primarySakeLabel: '主役の日本酒',
    videoFlowLabel: '動画導線',
    watchVideo: '動画を見る',
    viewExperienceFlow: '体験の流れを見る',
    contactFallback: 'お問い合わせ',
    faqTitle: 'よくある質問',
    playIcon: '▶',
  },
} as const

function getFieldErrorMessage(payload: ApiErrorShape, fallback: string) {
  const formError = payload.error?.formErrors?.[0]

  if (formError) {
    return formError
  }

  const fieldErrors = payload.error?.fieldErrors

  if (fieldErrors) {
    const firstFieldMessage = Object.values(fieldErrors).find((messages) => messages && messages.length > 0)?.[0]

    if (firstFieldMessage) {
      return firstFieldMessage
    }
  }

  return payload.message ?? fallback
}

export default function HomePage() {
  const { locale } = useLocale()
  const copy = uiCopy[locale]
  const { data, isLoading, error } = useCmsJson<HomePageResponse>(`/api/home?locale=${encodeURIComponent(locale)}`)
  const [newsletterForm, setNewsletterForm] = useState({
    email: '',
    consent: false,
  })
  const [newsletterStatus, setNewsletterStatus] = useState<{ tone: 'success' | 'error'; message: string } | null>(null)
  const [isSubmittingNewsletter, setIsSubmittingNewsletter] = useState(false)

  async function handleNewsletterSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmittingNewsletter(true)
    setNewsletterStatus(null)

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: newsletterForm.email,
          consent: newsletterForm.consent,
          source: 'home-page',
          sourcePage: '/',
          locale,
        }),
      })

      const payload = (await response.json().catch(() => ({}))) as ApiErrorShape & { ok?: boolean }

      if (!response.ok || !payload.ok) {
        setNewsletterStatus({
          tone: 'error',
          message: getFieldErrorMessage(payload, copy.newsletterError),
        })
        return
      }

      setNewsletterStatus({
        tone: 'success',
        message: payload.message ?? copy.newsletterSuccess,
      })
      setNewsletterForm({
        email: '',
        consent: false,
      })
    } catch {
      setNewsletterStatus({
        tone: 'error',
        message: copy.newsletterError,
      })
    } finally {
      setIsSubmittingNewsletter(false)
    }
  }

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
            <p className="section-copy">{error ?? copy.loadError}</p>
          </section>
        </div>
      </div>
    )
  }

  const featuredBox = data.featuredBox
  const featuredVideo = data.featuredVideo.video
  const concept = data.concept
  const dateLocale = 'ja-JP'

  return (
    <div className="home-page">
      <section className="home-hero-section">
        <Image
          src={featuredBox?.heroImageUrl ?? '/assets/home/hero/hero-main.webp'}
          alt={data.hero.title}
          fill
          priority
          sizes="100vw"
          className="home-hero-bg"
        />
        <div className="home-hero-overlay" />
        <div className="container-page home-hero-inner">
          <div className="home-hero-copy">
            <p className="eyebrow eyebrow-invert">{data.hero.kicker}</p>
            <h1>{data.hero.title}</h1>
            <p>{data.hero.description}</p>
            <div className="home-hero-actions">
              <Link href={data.hero.primaryCtaHref} className="cta-primary">
                {data.hero.primaryCtaLabel}
              </Link>
              <Link href={data.hero.secondaryCtaHref} className="cta-secondary cta-secondary-invert">
                {data.hero.secondaryCtaLabel}
              </Link>
              {featuredBox ? (
                <Link href={`/boxes/${featuredBox.slug}`} className="home-text-link">
                  {featuredBox.title}
                </Link>
              ) : null}
            </div>
          </div>

          <div className="home-hero-aside" aria-label={data.hero.notice}>
            <p>{data.hero.notice}</p>
            <dl>
              {data.hero.stats.map((stat) => (
                <div key={`${stat.value}-${stat.label}`}>
                  <dt>{stat.value}</dt>
                  <dd>{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="home-news-band" id="news">
        <div className="container-page home-news-grid">
          <div>
            <p className="eyebrow">{copy.newsKicker}</p>
            <h2>{copy.newsTitle}</h2>
          </div>
          <div className="home-news-list">
            {data.news.map((item) => (
              <article key={item.id}>
                <time>{item.publishedAt ? new Date(item.publishedAt).toLocaleDateString(dateLocale) : '-'}</time>
                <span>{item.category}</span>
                <p>{item.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {concept ? (
        <section className="home-section">
          <div className="container-page home-concept-grid">
            <div className="home-section-heading">
              <p className="eyebrow">{copy.conceptKicker}</p>
              <h2>{concept.title}</h2>
              {concept.subtitle ? <p>{concept.subtitle}</p> : null}
              <p>{concept.body}</p>
              {concept.ctaLabel && concept.ctaLink ? (
                <Link href={concept.ctaLink} className="cta-secondary">
                  {concept.ctaLabel}
                </Link>
              ) : null}
            </div>
            <div className="home-concept-list">
              {concept.bullets.map((point) => (
                <article key={point.title} className="home-lined-item">
                  <h3>{point.title}</h3>
                  {point.body ? <p>{point.body}</p> : null}
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {featuredBox ? (
        <>
          <section className="home-section home-monthly-section">
            <div className="container-page home-monthly-grid">
              <div className="home-monthly-image">
                <Image src={featuredBox.coverImageUrl ?? '/assets/home/box/box-food.webp'} alt={featuredBox.title} fill sizes="(min-width: 1024px) 48vw, 100vw" />
              </div>
              <div className="home-monthly-copy">
                <p className="eyebrow">{featuredBox.homeBadge ?? copy.featuredKicker}</p>
                <h2>{featuredBox.homeTitle ?? featuredBox.title}</h2>
                <p>{featuredBox.homeSubtitle ?? featuredBox.summary}</p>
                <p>{featuredBox.homeSummary ?? featuredBox.description}</p>
                <dl>
                  <div>
                    <dt>{copy.themeLabel}</dt>
                    <dd>{featuredBox.themeLabel ?? featuredBox.title}</dd>
                  </div>
                  <div>
                    <dt>{copy.regionLabel}</dt>
                    <dd>{featuredBox.regionName ?? '-'}</dd>
                  </div>
                  <div>
                    <dt>{copy.primarySakeLabel}</dt>
                    <dd>{featuredBox.sakes[0]?.name ?? '-'}</dd>
                  </div>
                  <div>
                    <dt>{copy.videoFlowLabel}</dt>
                    <dd>{featuredBox.videos[0]?.title ?? copy.featuredVideoFallback}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </section>

          <section className="home-section">
            <div className="container-page">
              <div className="home-section-heading home-heading-row">
                <div>
                  <p className="eyebrow">{copy.featuredKicker}</p>
                  <h2>{featuredBox.homeTitle ?? featuredBox.title ?? copy.featuredContentsTitle}</h2>
                  <p>{featuredBox.homeSummary ?? featuredBox.description ?? copy.featuredContentsDescription}</p>
                </div>
                <Link href={`/boxes/${featuredBox.slug}`} className="cta-secondary">
                  {featuredBox.primaryCtaLabel ?? copy.detailLabel}
                </Link>
              </div>

              <div className="home-box-grid">
                {featuredBox.sakes.slice(0, 1).map((item) => (
                  <article key={item.id} className="home-box-card">
                    <div className="home-box-card-image">
                      <Image src={item.imageUrl ?? '/assets/home/box/box-sake.webp'} alt={item.name} fill sizes="(min-width: 1024px) 25vw, 100vw" />
                    </div>
                    <div>
                      <h3>{copy.featuredSakes}</h3>
                      <p>{item.name}</p>
                    </div>
                  </article>
                ))}
                {featuredBox.recipes.slice(0, 1).map((item) => (
                  <article key={item.id} className="home-box-card">
                    <div className="home-box-card-image">
                      <Image src={item.coverImageUrl ?? '/assets/home/box/box-recipe-card.webp'} alt={item.title} fill sizes="(min-width: 1024px) 25vw, 100vw" />
                    </div>
                    <div>
                      <h3>{copy.featuredRecipes}</h3>
                      <p>{item.title}</p>
                    </div>
                  </article>
                ))}
                {featuredBox.videos.slice(0, 1).map((item) => (
                  <article key={item.id} className="home-box-card">
                    <div className="home-box-card-image">
                      <Image src={item.thumbnailUrl ?? '/assets/home/hero/hero-video-thumbnail.webp'} alt={item.title} fill sizes="(min-width: 1024px) 25vw, 100vw" />
                    </div>
                    <div>
                      <h3>{copy.featuredVideos}</h3>
                      <p>{item.title}</p>
                    </div>
                  </article>
                ))}
                <article className="home-box-card">
                  <div className="home-box-card-image">
                    <Image src={featuredBox.heroImageUrl ?? '/assets/home/hero/hero-main.webp'} alt={featuredBox.title} fill sizes="(min-width: 1024px) 25vw, 100vw" />
                  </div>
                  <div>
                    <h3>{featuredBox.title}</h3>
                    <p>{featuredBox.summary}</p>
                  </div>
                </article>
              </div>
            </div>
          </section>
        </>
      ) : null}

      <section className="home-section">
        <div className="container-page home-video-grid">
          {featuredVideo ? (
            <div className="home-video-player">
              <iframe
                title={featuredVideo.title}
                src={youtubeEmbedUrl(featuredVideo.youtubeVideoId)}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="home-video-image">
              <Image
                src="/assets/home/hero/hero-video-thumbnail.webp"
                alt={copy.featuredVideoFallback}
                fill
                sizes="(min-width: 1024px) 46vw, 100vw"
              />
              <span aria-hidden="true">{copy.playIcon}</span>
            </div>
          )}
          <div className="home-section-heading">
            <p className="eyebrow">{data.featuredVideo.kicker ?? 'VIDEO / RECIPE'}</p>
            <h2>{data.featuredVideo.title ?? featuredVideo?.title ?? copy.featuredVideoFallback}</h2>
            <p>{data.featuredVideo.description ?? featuredVideo?.summary ?? copy.featuredVideoFallback}</p>
            <div className="flex flex-wrap gap-3">
              <Link href={data.featuredVideo.ctaHref ?? (featuredVideo ? `/videos/${featuredVideo.slug}` : '/videos')} className="cta-primary">
                {data.featuredVideo.ctaLabel ?? featuredVideo?.ctaLabel ?? copy.watchVideo}
              </Link>
              <Link href="/experience" className="cta-secondary">
                {copy.viewExperienceFlow}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="home-section home-scenes-section">
        <div className="container-page">
          <div className="home-section-heading">
            <p className="eyebrow">{copy.recommendedKicker}</p>
            <h2>{copy.recommendedTitle}</h2>
          </div>
          <div className="home-box-grid">
            {data.recommendedBoxes.map((item) => (
              <article key={item.id} className="home-box-card">
                <div className="home-box-card-image">
                  <Image src={item.coverImageUrl ?? '/assets/home/box/box-food.webp'} alt={item.title} fill sizes="(min-width: 1024px) 25vw, 100vw" />
                </div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <Link href={`/boxes/${item.slug}`} className="home-text-link" style={{ color: 'var(--color-gold-dark)' }}>
                    {copy.detailLabel}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {data.faq.items.length > 0 ? (
        <section className="home-section">
          <div className="container-page">
            <div className="home-section-heading home-heading-row">
              <div>
                <p className="eyebrow">{data.faq.kicker ?? 'FAQ'}</p>
                <h2>{data.faq.title ?? copy.faqTitle}</h2>
                {data.faq.description ? <p>{data.faq.description}</p> : null}
              </div>
              <Link href="/faq" className="cta-secondary">
                {copy.detailLabel}
              </Link>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {data.faq.items.map((item) => (
                <article key={item.id} className="surface-card">
                  <h3 className="mb-3 text-lg font-semibold text-stone-950">{item.question}</h3>
                  <p className="text-sm leading-7 text-stone-700">{item.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="home-section home-newsletter-section">
        <div className="container-page home-newsletter-grid">
          <div className="home-section-heading">
            <p className="eyebrow">{copy.newsletterKicker}</p>
            <h2>{copy.newsletterTitle}</h2>
            <p>{copy.newsletterDescription}</p>
          </div>

          <form className="home-newsletter-form" onSubmit={handleNewsletterSubmit}>
            <label>
              <span>{copy.newsletterLabel}</span>
              <input
                required
                type="email"
                value={newsletterForm.email}
                placeholder={copy.newsletterPlaceholder}
                onChange={(event) => setNewsletterForm((current) => ({ ...current, email: event.target.value }))}
              />
            </label>
            <label className="home-consent-row">
              <input
                checked={newsletterForm.consent}
                required
                type="checkbox"
                onChange={(event) =>
                  setNewsletterForm((current) => ({
                    ...current,
                    consent: event.target.checked,
                  }))
                }
              />
              <span>{copy.newsletterConsent}</span>
            </label>
            {newsletterStatus ? <FormStatus tone={newsletterStatus.tone} message={newsletterStatus.message} /> : null}
            <button type="submit" disabled={isSubmittingNewsletter} className="cta-primary disabled:cursor-wait disabled:opacity-70">
              {isSubmittingNewsletter ? copy.newsletterSubmitPending : copy.newsletterSubmitIdle}
            </button>
          </form>
        </div>
      </section>

      <section className="home-final-cta">
        <div className="container-page home-final-inner">
          <div>
            <p className="eyebrow eyebrow-invert">{data.finalCta.kicker ?? 'CONTACT'}</p>
            <h2>{data.finalCta.title ?? featuredBox?.title ?? copy.contactFallback}</h2>
            <p>{data.finalCta.description ?? featuredBox?.summary ?? ''}</p>
          </div>
          <div className="home-final-actions">
            {data.finalCta.primaryCtaLabel && data.finalCta.primaryCtaHref ? (
              <Link href={data.finalCta.primaryCtaHref} className="cta-primary">
                {data.finalCta.primaryCtaLabel}
              </Link>
            ) : null}
            {data.finalCta.secondaryCtaLabel && data.finalCta.secondaryCtaHref ? (
              <Link href={data.finalCta.secondaryCtaHref} className="cta-secondary cta-secondary-invert">
                {data.finalCta.secondaryCtaLabel}
              </Link>
            ) : null}
          </div>
        </div>
      </section>
    </div>
  )
}
