'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLocale } from '@/components/locale-provider'

const videoCopy = {
  ja: {
    kicker: '動画とレシピ',
    title: 'レシピ動画を、ギフトボックスの価値を深める続きの体験に。',
    description:
      'YouTube動画は単なる補足ではなく、開封後の料理、盛り付け、ペアリングを導くコンテンツです。公開コンテンツとして見せながら、将来の会員向け拡張にもつながる構成にします。',
    featuredTitle: '今月のおすすめ動画',
    featuredDescription:
      '料理の手順、日本酒との合わせ方、地域の背景を一本の流れで見せる代表動画を想定しています。',
    featuredPoints: ['レシピカードと同じ順番で見られる', 'QRコードから迷わず到達できる', 'SNSで共有しやすい短い導線'],
    themesTitle: '動画テーマ案',
    themesLead: '公開サイトの段階では、実動画が揃う前でも見せ方と導線を先に確認できます。',
    themes: [
      {
        title: '季節の晩酌レシピ',
        description: '旬の食材と日本酒の組み合わせを、短く分かりやすい料理動画として紹介します。',
      },
      {
        title: '郷土料理を味わう',
        description: '料理の背景や地域の物語を添え、箱の中身に編集的な深みを加えます。',
      },
      {
        title: 'ギフトの楽しみ方',
        description: '開封、盛り付け、贈った相手との過ごし方まで、利用シーンを想起させます。',
      },
      {
        title: '日本酒ペアリング入門',
        description: '初心者でも選び方や合わせ方が分かる、安心感のある導入コンテンツです。',
      },
    ],
    flowTitle: 'QRからYouTubeへ、自然につながる導線',
    flowItems: ['箱に同梱されたレシピカードを見る', 'QRコードを読み取る', '料理動画で手順を確認する', '食卓で日本酒と一緒に味わう'],
    primaryCta: '会員登録ページへ',
    secondaryCta: '問い合わせる',
  },
  'zh-CN': {
    kicker: '视频与食谱',
    title: '让食谱视频成为礼盒价值的延伸体验。',
    description:
      'YouTube视频不是附属内容，而是开盒后料理、摆盘和搭配的引导。第一版先作为公开内容展示，同时保留后续会员扩展空间。',
    featuredTitle: '本月推荐视频',
    featuredDescription: '用一条代表视频讲清料理步骤、日本酒搭配和地域背景。',
    featuredPoints: ['和食谱卡顺序一致', '从QR码自然到达', '适合SNS分享'],
    themesTitle: '视频主题案',
    themesLead: '即使真实视频还没齐，也能先确认展示方式和导线。',
    themes: [
      { title: '季节晚酌食谱', description: '围绕当季食材和日本酒搭配制作短视频。' },
      { title: '品味地方料理', description: '加入料理背景和地域故事，提升内容深度。' },
      { title: '礼盒使用方式', description: '展示开箱、摆盘和送礼场景。' },
      { title: '日本酒搭配入门', description: '降低新用户理解日本酒的门槛。' },
    ],
    flowTitle: '从QR码自然连接到YouTube',
    flowItems: ['查看随盒食谱卡', '读取QR码', '通过料理视频确认步骤', '在餐桌上与日本酒一起品尝'],
    primaryCta: '前往会员注册',
    secondaryCta: '联系咨询',
  },
} as const

export default function VideosPage() {
  const { locale } = useLocale()
  const copy = videoCopy[locale]

  return (
    <main className="section-space content-page">
      <div className="container-page space-y-20">
        <section className="content-hero">
          <div className="space-y-6">
            <p className="eyebrow">{copy.kicker}</p>
            <h1 className="section-title">{copy.title}</h1>
            <p className="section-copy max-w-2xl">{copy.description}</p>
          </div>
          <div className="content-hero-visual video-photo-hero">
            <Image src="/assets/home/hero/hero-video-thumbnail.webp" alt="料理動画のサムネイル" fill priority sizes="(min-width: 1024px) 52vw, 100vw" />
            <div className="video-photo-caption">
              <span className="video-play-mark" aria-hidden="true">
                ▶
              </span>
              <p>{copy.featuredTitle}</p>
              <h2>{copy.featuredTitle}</h2>
              <span>{copy.featuredDescription}</span>
            </div>
            <div className="video-point-row">
              {copy.featuredPoints.map((point) => (
                <span key={point}>{point}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="space-y-8">
          <div className="content-section-intro max-w-3xl">
            <p className="eyebrow">{copy.themesTitle}</p>
            <h2>{copy.themesTitle}</h2>
            <p>{copy.themesLead}</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {copy.themes.map((theme) => (
              <article key={theme.title} className="video-theme-card">
                <div className="video-thumb-photo" aria-hidden="true">
                  <Image src="/assets/home/hero/hero-video-thumbnail.webp" alt="" fill sizes="(min-width: 768px) 24vw, 100vw" />
                  <span>▶</span>
                </div>
                <div>
                  <p className="video-tag">YouTube</p>
                  <h3>{theme.title}</h3>
                  <p>{theme.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-band">
          <div className="content-section-intro">
            <p className="eyebrow">{copy.flowTitle}</p>
            <h2>{copy.flowTitle}</h2>
          </div>
          <div className="video-flow">
            {copy.flowItems.map((item, index) => (
              <div key={item} className="video-flow-step">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/register" className="cta-primary">
              {copy.primaryCta}
            </Link>
            <Link href="/contact" className="cta-secondary">
              {copy.secondaryCta}
            </Link>
          </div>
        </section>
      </div>
    </main>
  )
}
