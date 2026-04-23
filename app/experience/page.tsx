'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLocale } from '@/components/locale-provider'

const experienceCopy = {
  ja: {
    kicker: '体験内容',
    title: '箱を開ける前から、食卓で味わう時間までを設計します。',
    description:
      '日本酒、郷土料理、レシピカード、動画をばらばらに見せるのではなく、贈られた方が自然に次の行動へ進める体験として構成します。',
    cta: '動画ハブを見る',
    journeyTitle: '体験の流れ',
    journeyLead: '開封、読む、作る、味わう、共有する。小さな所作の積み重ねがサービスの記憶になります。',
    journey: [
      {
        step: '01',
        title: '届いた箱を開ける',
        description: '和紙やカード、酒瓶の佇まいから、日常の食卓が少し特別になる期待感をつくります。',
      },
      {
        step: '02',
        title: '地域の物語を読む',
        description: '酒蔵や郷土料理の背景を短い編集コンテンツで伝え、味わう前の会話を生みます。',
      },
      {
        step: '03',
        title: 'レシピを見ながら作る',
        description: '紙のカードで全体を把握し、細かな手順はQRコードから動画で確認できるようにします。',
      },
      {
        step: '04',
        title: '日本酒と一緒に味わう',
        description: 'ペアリングの意図が伝わることで、日本酒初心者でも安心して楽しめる体験になります。',
      },
    ],
    sceneTitle: '贈り物として使いやすい場面',
    scenes: [
      { title: '季節のご挨拶', description: 'お中元や年末年始など、気持ちを丁寧に届けたい場面に。' },
      { title: '自宅での特別な夕食', description: '外食ではなく、家の食卓で地域の味を楽しみたい方に。' },
      { title: '企業の関係構築', description: '単なる物品ではなく、話題と余韻を残す法人ギフトとして。' },
    ],
    detailTitle: '同梱物はすべて動画体験につながる',
    detail:
      'レシピカード、QRコード、YouTube動画、SNS導線をひと続きに設計することで、物理的なギフトボックスとデジタルコンテンツが自然につながります。',
  },
  'zh-CN': {
    kicker: '体验内容',
    title: '从开盒前的期待，到餐桌上的品尝时间，都作为体验来设计。',
    description:
      '日本酒、地方料理、食谱卡和视频不是分散展示，而是让收礼者自然进入下一步行动的体验路径。',
    cta: '查看视频中心',
    journeyTitle: '体验流程',
    journeyLead: '开盒、阅读、制作、品尝、分享，每一步都会形成服务记忆。',
    journey: [
      { step: '01', title: '打开收到的礼盒', description: '通过和纸、卡片、酒瓶陈列营造礼赠感。' },
      { step: '02', title: '阅读地域故事', description: '用简洁内容介绍酒藏和地方料理背景。' },
      { step: '03', title: '看着食谱制作', description: '纸卡掌握整体，细节通过QR码进入视频确认。' },
      { step: '04', title: '和日本酒一起品尝', description: '通过搭配意图降低日本酒入门门槛。' },
    ],
    sceneTitle: '适合作为礼物的场景',
    scenes: [
      { title: '季节问候', description: '适合中元、年末年初等需要郑重表达心意的场景。' },
      { title: '家中的特别晚餐', description: '适合想在家体验地域风味的人。' },
      { title: '企业关系维护', description: '作为能留下话题和余韵的企业礼品。' },
    ],
    detailTitle: '随盒内容都会连接到视频体验',
    detail: '通过食谱卡、QR码、YouTube视频和SNS入口，让实体礼盒与数字内容自然连接。',
  },
} as const

export default function ExperiencePage() {
  const { locale } = useLocale()
  const copy = experienceCopy[locale]

  return (
    <main className="section-space content-page">
      <div className="container-page space-y-20">
        <section className="content-hero">
          <div className="space-y-6">
            <p className="eyebrow">{copy.kicker}</p>
            <h1 className="section-title">{copy.title}</h1>
            <p className="section-copy max-w-2xl">{copy.description}</p>
            <Link href="/videos" className="cta-primary">
              {copy.cta}
            </Link>
          </div>
          <div className="content-hero-visual experience-photo-visual">
            <Image src="/assets/home/hero/hero-main.webp" alt="開封されたギフトボックスと日本酒" fill sizes="(min-width: 1024px) 52vw, 100vw" />
            <div className="experience-story-card">
              <Image src="/assets/home/box/box-story-card.webp" alt="地域の物語カード" fill sizes="220px" />
            </div>
          </div>
        </section>

        <section className="content-band">
          <div className="content-section-intro">
            <p className="eyebrow">{copy.journeyTitle}</p>
            <h2>{copy.journeyTitle}</h2>
            <p>{copy.journeyLead}</p>
          </div>
          <div className="experience-timeline">
            {copy.journey.map((item) => (
              <article key={item.step} className="timeline-card">
                <span>{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div className="content-section-intro">
            <p className="eyebrow">{copy.sceneTitle}</p>
            <h2>{copy.sceneTitle}</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {copy.scenes.map((scene) => (
              <article key={scene.title} className="editorial-card scene-card">
                <h3>{scene.title}</h3>
                <p>{scene.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="soft-panel grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="video-link-photo" aria-hidden="true">
            <Image src="/assets/home/box/box-recipe-card.webp" alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" />
          </div>
          <div className="content-section-intro">
            <p className="eyebrow">{copy.detailTitle}</p>
            <h2>{copy.detailTitle}</h2>
            <p>{copy.detail}</p>
          </div>
        </section>
      </div>
    </main>
  )
}
