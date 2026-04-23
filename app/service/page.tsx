'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLocale } from '@/components/locale-provider'

const serviceCopy = {
  ja: {
    kicker: 'サービス概要',
    title: '日本酒、郷土料理、動画体験までをひと箱に束ねた定期ギフト。',
    description:
      '季節ごとに選んだ日本酒と、相性の良い郷土料理の提案、レシピカード、YouTube動画への導線を組み合わせ、贈られた方が開封後も楽しめる体験として届けます。',
    primaryCta: '動画とレシピを見る',
    secondaryCta: '相談してみる',
    compositionTitle: '箱に入るもの',
    compositionLead: '単なる詰め合わせではなく、味わう順番まで想像できる構成です。',
    composition: [
      {
        label: '01',
        title: '季節の日本酒',
        description: '地域性、味わい、造り手の背景が伝わる一本を中心に、月ごとのテーマを組み立てます。',
      },
      {
        label: '02',
        title: '郷土料理の提案',
        description: '日本酒に合わせたい地方の一皿を紹介し、家庭でも楽しみやすい食体験へつなぎます。',
      },
      {
        label: '03',
        title: 'レシピカード',
        description: '材料、手順、味わいのポイントを紙で同梱し、贈り物として手元に残る情報にします。',
      },
      {
        label: '04',
        title: 'YouTube動画導線',
        description: 'QRコードから料理動画へつながり、作り方や盛り付けを迷わず確認できます。',
      },
    ],
    cadenceTitle: '定期配送の不安を先にほどく',
    cadenceLead:
      '初期版では決済や配送管理は実装しませんが、公開サイト上ではユーザーが知りたい運用イメージを明確に伝えます。',
    cadence: [
      { title: '配送頻度', description: '月1回のテーマ配送を想定した説明で、継続して届く楽しみを伝えます。' },
      { title: 'スキップ', description: '予定が合わない月は相談できる前提として案内し、継続への心理的負担を下げます。' },
      { title: '解約', description: '正式な締切や手続き条件は、運用ルール確定後に差し替えられる表現で整理します。' },
    ],
    audienceTitle: 'こんな方に向けたサービスです',
    audience: [
      '日本酒をもっと深く楽しみたい方',
      'ものだけでなく体験を贈りたい方',
      '地域の食文化や酒蔵の物語に触れたい方',
      '企業の季節ギフトや関係構築施策を検討する方',
    ],
    differenceTitle: '一般的なギフトボックスとの違い',
    differences: [
      {
        title: '開けて終わらない',
        description: '動画とレシピによって、箱を開けた後の調理、盛り付け、会話まで体験が続きます。',
      },
      {
        title: '地域の文脈が伝わる',
        description: '食材や料理の背景を添えることで、単なる商品紹介ではなく小さな旅のような余韻をつくります。',
      },
      {
        title: 'SNSと相性が良い',
        description: '開封、料理、視聴の場面が分かれているため、動画やSNSで紹介しやすい導線を設計できます。',
      },
    ],
  },
  'zh-CN': {
    kicker: '服务概要',
    title: '把日本酒、地方料理和视频体验打包成一份定期礼盒。',
    description:
      '围绕季节日本酒、适合搭配的地方料理、食谱卡和YouTube视频入口，构成一个收礼后仍能继续体验的内容型礼盒服务。',
    primaryCta: '查看视频与食谱',
    secondaryCta: '前往咨询',
    compositionTitle: '礼盒内容',
    compositionLead: '不是简单拼装商品，而是能让用户想象品尝顺序的体验设计。',
    composition: [
      { label: '01', title: '季节日本酒', description: '围绕地域、风味和酒藏背景选择每月主题酒。' },
      { label: '02', title: '地方料理提案', description: '介绍适合与日本酒搭配的一道地方料理。' },
      { label: '03', title: '食谱卡', description: '把材料、步骤和风味提示做成随盒纸卡。' },
      { label: '04', title: 'YouTube视频入口', description: '通过QR码连接料理视频，降低烹饪和摆盘门槛。' },
    ],
    cadenceTitle: '提前说明定期配送的关切',
    cadenceLead: '第一版不做支付和配送管理，但公开页面需要把用户会担心的订阅信息讲清楚。',
    cadence: [
      { title: '配送频率', description: '以每月一次主题配送作为展示前提。' },
      { title: '跳过', description: '先表达可按月咨询跳过的运营方向。' },
      { title: '解约', description: '正式期限和手续在客户规则确认后替换。' },
    ],
    audienceTitle: '面向人群',
    audience: ['想更深入享受日本酒的人', '想赠送体验而不只是商品的人', '对地域饮食文化感兴趣的人', '考虑企业礼赠的人'],
    differenceTitle: '与普通礼盒的区别',
    differences: [
      { title: '开盒后仍能继续体验', description: '通过视频和食谱继续引导料理、摆盘与交流。' },
      { title: '讲清地域语境', description: '让料理与酒藏背景形成小旅行般的余韵。' },
      { title: '适合SNS传播', description: '开箱、料理、观看视频都能自然形成传播素材。' },
    ],
  },
} as const

export default function ServicePage() {
  const { locale } = useLocale()
  const copy = serviceCopy[locale]

  return (
    <main className="section-space content-page">
      <div className="container-page space-y-20">
        <section className="content-hero">
          <div className="space-y-6">
            <p className="eyebrow">{copy.kicker}</p>
            <h1 className="section-title">{copy.title}</h1>
            <p className="section-copy max-w-2xl">{copy.description}</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/videos" className="cta-primary">
                {copy.primaryCta}
              </Link>
              <Link href="/contact" className="cta-secondary">
                {copy.secondaryCta}
              </Link>
            </div>
          </div>
          <div className="content-hero-visual content-photo-collage">
            <Image src="/assets/home/box/box-sake.webp" alt="日本酒と酒器" fill sizes="(min-width: 1024px) 52vw, 100vw" />
            <div className="content-photo-overlay">
              <div className="mini-photo">
                <Image src="/assets/home/box/box-food.webp" alt="郷土料理の一皿" fill sizes="180px" />
              </div>
              <div className="mini-photo">
                <Image src="/assets/home/box/box-recipe-card.webp" alt="レシピカード" fill sizes="180px" />
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-start">
          <div className="content-section-intro">
            <p className="eyebrow">{copy.compositionTitle}</p>
            <h2>{copy.compositionTitle}</h2>
            <p>{copy.compositionLead}</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {copy.composition.map((item) => (
              <article key={item.title} className="editorial-card">
                <span>{item.label}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="content-band">
          <div className="content-section-intro">
            <p className="eyebrow">{copy.cadenceTitle}</p>
            <h2>{copy.cadenceTitle}</h2>
            <p>{copy.cadenceLead}</p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {copy.cadence.map((item) => (
              <article key={item.title} className="quiet-card">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="soft-panel">
            <p className="eyebrow mb-5">{copy.audienceTitle}</p>
            <div className="space-y-3">
              {copy.audience.map((item) => (
                <p key={item} className="pill">
                  {item}
                </p>
              ))}
            </div>
          </div>
          <div className="space-y-5">
            <div className="content-section-intro">
              <p className="eyebrow">{copy.differenceTitle}</p>
              <h2>{copy.differenceTitle}</h2>
            </div>
            <div className="space-y-4">
              {copy.differences.map((item) => (
                <article key={item.title} className="story-row">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
