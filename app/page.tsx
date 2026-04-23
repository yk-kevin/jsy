'use client'

import Image from 'next/image'
import Link from 'next/link'
import { FormEvent, useState } from 'react'
import { FormStatus } from '@/components/form-status'
import { useLocale } from '@/components/locale-provider'

type ApiErrorShape = {
  error?: {
    fieldErrors?: Record<string, string[] | undefined>
    formErrors?: string[]
  }
  message?: string
}

const homeCopy = {
  ja: {
    heroKicker: '日本酒と郷土料理を、毎月の食卓体験へ。',
    heroTitle: '箱を開けるだけで、地域を味わう小さな旅が始まる。',
    heroDescription:
      '厳選した日本酒、土地の食文化を伝える一品、レシピカード、YouTube動画をひと箱に。贈り物にも自宅の晩酌にも使える、体験型ギフトボックスサービスです。',
    heroNotice: '20歳未満の方への酒類販売は行いません',
    primaryCta: 'サービスを見る',
    secondaryCta: 'お問い合わせ',
    registerCta: '会員登録',
    stats: [
      { value: '月1回', label: 'テーマ配送予定' },
      { value: 'QR動画', label: 'レシピ導線' },
      { value: '法人相談', label: 'ギフト対応' },
    ],
    newsKicker: 'NEWS',
    newsTitle: 'お知らせ',
    news: [
      { date: '2026.04.23', label: 'サイト準備中', text: '日本酒と郷土料理を届ける定期ギフトサービスの先行案内を開始しました。' },
      { date: '2026.04.23', label: '動画企画', text: 'レシピカードからYouTube動画へつながる体験設計を公開準備中です。' },
      { date: '2026.04.23', label: '法人向け', text: '季節のご挨拶、福利厚生、関係構築ギフトのご相談を受け付けています。' },
    ],
    conceptKicker: 'CONCEPT',
    conceptTitle: 'ものを届けるのではなく、食卓の時間を編集して届けます。',
    conceptLead:
      '日本酒を選ぶ理由、料理を合わせる理由、動画で確認できる安心感。箱の中身がそれぞれ独立するのではなく、開封から食卓までひと続きの体験になるよう設計します。',
    conceptPoints: [
      { title: '日本酒の背景がわかる', description: '酒蔵、地域、味わいの特徴を短く読みやすい編集コンテンツで伝えます。' },
      { title: '料理との合わせ方が明確', description: '郷土料理や季節の一品を通じて、日本酒初心者にも楽しみ方が伝わります。' },
      { title: '動画で迷わず作れる', description: '紙のレシピカードとQRコードで、調理手順や盛り付けを自然に確認できます。' },
    ],
    monthlyKicker: 'MONTHLY THEME',
    monthlyTitle: '今月のテーマ例：新潟の淡麗な一献と、発酵のうまみを味わう食卓。',
    monthlyDescription:
      'テーマ、地域、酒蔵の物語、料理提案をひとつにまとめ、届いたその日から食卓で楽しめる構成を想定しています。',
    monthlySpecs: [
      ['地域', '新潟 / NIIGATA'],
      ['日本酒', '季節に合わせた720mlボトル'],
      ['料理', '発酵食品を使った晩酌レシピ'],
      ['動画', '調理・盛り付け・ペアリング解説'],
    ],
    boxKicker: 'BOX CONTENTS',
    boxTitle: '届くものがすぐに理解できる、正式サイトらしい情報設計。',
    boxItems: [
      { title: '季節の日本酒', text: '味わい、香り、酒蔵の背景が伝わる一本を選定します。', image: '/assets/home/box/box-sake.webp' },
      { title: '地域の美味しい一品', text: '日本酒と合わせたい郷土料理や食品をテーマに沿って提案します。', image: '/assets/home/box/box-food.webp' },
      { title: 'ストーリーカード', text: '地域、造り手、食文化を短く読みやすいカードにまとめます。', image: '/assets/home/box/box-story-card.webp' },
      { title: 'QR付きレシピカード', text: '紙で全体を確認し、細かな手順は動画へ自然につながります。', image: '/assets/home/box/box-recipe-card.webp' },
    ],
    flowKicker: 'HOW IT WORKS',
    flowTitle: '申し込み前に、利用の流れがわかること。',
    flow: [
      { step: '01', title: 'テーマを確認', text: '公開ページやメールで次回テーマ、地域、料理の方向性を確認します。' },
      { step: '02', title: 'ボックスが届く', text: '日本酒、食の提案、カード類を月1回の体験として受け取ります。' },
      { step: '03', title: '動画を見る', text: 'QRコードからYouTubeへ進み、料理やペアリングを確認します。' },
      { step: '04', title: '食卓で味わう', text: '日本酒と料理を合わせ、地域の物語まで楽しむ時間にします。' },
    ],
    videoKicker: 'VIDEO / RECIPE',
    videoTitle: '動画は補足ではなく、開封後の体験を完成させる導線です。',
    videoDescription:
      'レシピカードから動画へ、動画から会員登録や次回テーマへ。公開コンテンツとして見せながら、将来の会員向け展開にもつながる構成です。',
    videoCta: '動画・レシピを見る',
    scenesKicker: 'GIFT SCENES',
    scenesTitle: '個人ギフトにも、法人の関係構築にも使いやすく。',
    scenes: [
      { title: '季節のご挨拶', text: 'お中元、年末年始、誕生日など、体験が残る贈り物に。' },
      { title: '自宅での特別な晩酌', text: '外食ではなく、家で地域の味をゆっくり楽しむ時間に。' },
      { title: '法人ギフト・福利厚生', text: '取引先への季節ギフト、社員向け体験施策の相談窓口として。' },
    ],
    operationKicker: 'OPERATION',
    operationTitle: '定期便の不安を先に説明します。',
    operationLead:
      'MVPでは決済・配送管理機能は含めませんが、正式サイトとして利用前に知りたい運用イメージを明確にします。',
    operations: [
      { title: '配送頻度', text: '月1回のテーマ配送を想定し、次回テーマを事前に案内します。' },
      { title: 'スキップ・休止', text: '予定が合わない月は相談できる案内枠を用意し、正式条件は運用確定後に反映します。' },
      { title: '解約について', text: '締切日や手続き方法は、確定した提供条件に合わせてFAQと規約へ明記します。' },
      { title: '酒類の取り扱い', text: '20歳未満の方への酒類販売は行わず、法令に沿った表示を整備します。' },
    ],
    newsletterKicker: 'NEWSLETTER',
    newsletterTitle: '次回テーマと公開動画のお知らせを受け取る',
    newsletterDescription:
      'メールマガジンでは、次回の地域テーマ、レシピ動画、先行案内をお送りします。登録は確認メールを経由する方式です。',
    newsletterLabel: 'メールアドレス',
    newsletterPlaceholder: 'sample@example.com',
    newsletterConsent: 'メールマガジン配信と利用規約に同意します。',
    newsletterSubmitIdle: 'メールマガジンに登録する',
    newsletterSubmitPending: '登録処理中です...',
    newsletterSuccess: '登録を受け付けました。確認メールの案内に従って登録を完了してください。',
    newsletterError: 'メールマガジン登録に失敗しました。入力内容をご確認ください。',
    finalTitle: 'まずはサービス内容を確認し、気になる点をご相談ください。',
    finalDescription:
      '正式リリース前の段階でも、ギフト用途、法人利用、動画連携、会員基盤についてご相談いただけます。',
  },
  'zh-CN': {
    heroKicker: '把日本酒与地方料理，变成每月的餐桌体验。',
    heroTitle: '打开礼盒，像一次小旅行一样品尝地域风味。',
    heroDescription:
      '严选日本酒、地方饮食文化、食谱卡和YouTube视频组成一个完整体验，适合送礼，也适合自己的季节晚酌。',
    heroNotice: '不向未满20岁用户销售酒类',
    primaryCta: '查看服务',
    secondaryCta: '联系咨询',
    registerCta: '会员注册',
    stats: [
      { value: '每月1次', label: '主题配送设想' },
      { value: 'QR视频', label: '食谱导线' },
      { value: '企业咨询', label: '礼赠支持' },
    ],
    newsKicker: 'NEWS',
    newsTitle: '最新信息',
    news: [
      { date: '2026.04.23', label: '准备中', text: '面向日本市场的日本酒与地方料理定期礼盒服务开始先行说明。' },
      { date: '2026.04.23', label: '视频企划', text: '正在准备从食谱卡连接到YouTube视频的体验导线。' },
      { date: '2026.04.23', label: '企业用途', text: '接受季节问候、员工福利和关系维护礼赠咨询。' },
    ],
    conceptKicker: 'CONCEPT',
    conceptTitle: '不是单纯寄送商品，而是编辑一段餐桌时间。',
    conceptLead:
      '为什么选择这款日本酒，为什么搭配这道料理，为什么视频能降低门槛。每一项内容都要串成从开箱到餐桌的完整体验。',
    conceptPoints: [
      { title: '理解日本酒背景', description: '用简短内容介绍酒藏、地域和风味特点。' },
      { title: '明确料理搭配', description: '通过地方料理和季节菜品，让入门用户也能理解喝法。' },
      { title: '用视频降低门槛', description: '纸质食谱卡与QR码连接，方便确认料理和摆盘步骤。' },
    ],
    monthlyKicker: 'MONTHLY THEME',
    monthlyTitle: '本月主题例：新潟淡丽日本酒与发酵风味餐桌。',
    monthlyDescription: '把主题、地域、酒藏故事和料理提案整合起来，让用户收到当天就能开始体验。',
    monthlySpecs: [
      ['地域', '新潟 / NIIGATA'],
      ['日本酒', '适合季节的720ml酒瓶'],
      ['料理', '使用发酵食品的晚酌食谱'],
      ['视频', '料理、摆盘、搭配解说'],
    ],
    boxKicker: 'BOX CONTENTS',
    boxTitle: '让用户立刻理解礼盒里有什么。',
    boxItems: [
      { title: '季节日本酒', text: '选择能传达风味、香气和酒藏背景的一瓶。', image: '/assets/home/box/box-sake.webp' },
      { title: '地域美味一品', text: '围绕主题选择适合与日本酒搭配的地方料理或食品。', image: '/assets/home/box/box-food.webp' },
      { title: '地域故事卡', text: '把地域、生产者和饮食文化整理成易读卡片。', image: '/assets/home/box/box-story-card.webp' },
      { title: '带QR的食谱卡', text: '纸卡确认整体流程，细节自然连接到视频。', image: '/assets/home/box/box-recipe-card.webp' },
    ],
    flowKicker: 'HOW IT WORKS',
    flowTitle: '申请前要先看懂使用流程。',
    flow: [
      { step: '01', title: '确认主题', text: '通过公开页面或邮件了解下期主题、地域和料理方向。' },
      { step: '02', title: '礼盒送达', text: '每月一次收到日本酒、食物提案和卡片内容。' },
      { step: '03', title: '观看视频', text: '从QR码进入YouTube，确认料理和搭配方法。' },
      { step: '04', title: '餐桌体验', text: '一边品尝日本酒和料理，一边理解地域故事。' },
    ],
    videoKicker: 'VIDEO / RECIPE',
    videoTitle: '视频不是附属内容，而是完成开箱后体验的导线。',
    videoDescription:
      '从食谱卡到视频，从视频到会员注册或下一期主题，既能作为公开内容展示，也能为后续会员内容扩展打基础。',
    videoCta: '查看视频与食谱',
    scenesKicker: 'GIFT SCENES',
    scenesTitle: '适合个人礼赠，也适合企业关系维护。',
    scenes: [
      { title: '季节问候', text: '中元、年末年初、生日等需要留下体验感的礼物。' },
      { title: '家中的特别晚酌', text: '不去餐厅，也能在家慢慢体验地域风味。' },
      { title: '企业礼赠 / 福利', text: '面向客户季节礼赠和员工体验活动的咨询入口。' },
    ],
    operationKicker: 'OPERATION',
    operationTitle: '提前解释定期服务的顾虑。',
    operationLead: 'MVP 不包含支付和配送管理，但正式网站需要先把用户关心的运营信息说清楚。',
    operations: [
      { title: '配送频率', text: '设想每月1次主题配送，并提前介绍下期主题。' },
      { title: '跳过 / 暂停', text: '准备可咨询说明，正式条件在运营规则确定后反映。' },
      { title: '解约', text: '截止日期和手续方法会按最终规则写入FAQ和条款。' },
      { title: '酒类说明', text: '不向未满20岁用户销售酒类，并按法规完善显示。' },
    ],
    newsletterKicker: 'NEWSLETTER',
    newsletterTitle: '接收下一期主题和公开视频通知',
    newsletterDescription: '邮件会发送地域主题、食谱视频和先行通知，注册采用确认邮件方式。',
    newsletterLabel: '邮箱地址',
    newsletterPlaceholder: 'sample@example.com',
    newsletterConsent: '我同意接收邮件并接受相关条款。',
    newsletterSubmitIdle: '订阅邮件',
    newsletterSubmitPending: '处理中...',
    newsletterSuccess: '已收到订阅申请，请根据确认邮件完成注册。',
    newsletterError: '订阅失败，请检查输入内容。',
    finalTitle: '先查看服务内容，再咨询具体用途。',
    finalDescription: '正式发布前，也可以咨询礼赠、企业使用、视频联动和会员基础功能。',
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
  const copy = homeCopy[locale]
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

  return (
    <div className="home-page">
      <section className="home-hero-section">
        <Image
          src="/assets/home/hero/hero-main.webp"
          alt="日本酒、郷土料理、レシピカードを含むギフトボックス"
          fill
          priority
          sizes="100vw"
          className="home-hero-bg"
        />
        <div className="home-hero-overlay" />
        <div className="container-page home-hero-inner">
          <div className="home-hero-copy">
            <p className="eyebrow eyebrow-invert">{copy.heroKicker}</p>
            <h1>{copy.heroTitle}</h1>
            <p>{copy.heroDescription}</p>
            <div className="home-hero-actions">
              <Link href="/service" className="cta-primary">
                {copy.primaryCta}
              </Link>
              <Link href="/contact" className="cta-secondary cta-secondary-invert">
                {copy.secondaryCta}
              </Link>
              <Link href="/register" className="home-text-link">
                {copy.registerCta}
              </Link>
            </div>
          </div>

          <div className="home-hero-aside" aria-label={copy.heroNotice}>
            <p>{copy.heroNotice}</p>
            <dl>
              {copy.stats.map((stat) => (
                <div key={stat.label}>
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
            {copy.news.map((item) => (
              <article key={`${item.date}-${item.label}`}>
                <time>{item.date}</time>
                <span>{item.label}</span>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="container-page home-concept-grid">
          <div className="home-section-heading">
            <p className="eyebrow">{copy.conceptKicker}</p>
            <h2>{copy.conceptTitle}</h2>
            <p>{copy.conceptLead}</p>
          </div>
          <div className="home-concept-list">
            {copy.conceptPoints.map((point) => (
              <article key={point.title} className="home-lined-item">
                <h3>{point.title}</h3>
                <p>{point.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section home-monthly-section">
        <div className="container-page home-monthly-grid">
          <div className="home-monthly-image">
            <Image src="/assets/home/box/box-sake.webp" alt="今月の日本酒テーマ例" fill sizes="(min-width: 1024px) 48vw, 100vw" />
          </div>
          <div className="home-monthly-copy">
            <p className="eyebrow">{copy.monthlyKicker}</p>
            <h2>{copy.monthlyTitle}</h2>
            <p>{copy.monthlyDescription}</p>
            <dl>
              {copy.monthlySpecs.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="container-page">
          <div className="home-section-heading home-heading-row">
            <div>
              <p className="eyebrow">{copy.boxKicker}</p>
              <h2>{copy.boxTitle}</h2>
            </div>
            <Link href="/experience" className="cta-secondary">
              {copy.primaryCta}
            </Link>
          </div>

          <div className="home-box-grid">
            {copy.boxItems.map((item) => (
              <article key={item.title} className="home-box-card">
                <div className="home-box-card-image">
                  <Image src={item.image} alt={item.title} fill sizes="(min-width: 1024px) 25vw, 100vw" />
                </div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section home-flow-section">
        <div className="container-page">
          <div className="home-section-heading">
            <p className="eyebrow">{copy.flowKicker}</p>
            <h2>{copy.flowTitle}</h2>
          </div>
          <div className="home-flow-grid">
            {copy.flow.map((item) => (
              <article key={item.step} className="home-flow-step">
                <span>{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="container-page home-video-grid">
          <div className="home-video-image">
            <Image src="/assets/home/hero/hero-video-thumbnail.webp" alt="レシピ動画のサムネイル" fill sizes="(min-width: 1024px) 46vw, 100vw" />
            <span aria-hidden="true">▶</span>
          </div>
          <div className="home-section-heading">
            <p className="eyebrow">{copy.videoKicker}</p>
            <h2>{copy.videoTitle}</h2>
            <p>{copy.videoDescription}</p>
            <Link href="/videos" className="cta-primary">
              {copy.videoCta}
            </Link>
          </div>
        </div>
      </section>

      <section className="home-section home-scenes-section">
        <div className="container-page home-scenes-grid">
          <div className="home-section-heading">
            <p className="eyebrow">{copy.scenesKicker}</p>
            <h2>{copy.scenesTitle}</h2>
          </div>
          <div className="home-scenes-list">
            {copy.scenes.map((scene) => (
              <article key={scene.title} className="home-lined-item">
                <h3>{scene.title}</h3>
                <p>{scene.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="container-page home-operation-panel">
          <div className="home-section-heading">
            <p className="eyebrow">{copy.operationKicker}</p>
            <h2>{copy.operationTitle}</h2>
            <p>{copy.operationLead}</p>
          </div>
          <div className="home-operation-grid">
            {copy.operations.map((operation) => (
              <article key={operation.title}>
                <h3>{operation.title}</h3>
                <p>{operation.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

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
            <p className="eyebrow eyebrow-invert">CONTACT</p>
            <h2>{copy.finalTitle}</h2>
            <p>{copy.finalDescription}</p>
          </div>
          <div className="home-final-actions">
            <Link href="/service" className="cta-primary">
              {copy.primaryCta}
            </Link>
            <Link href="/contact" className="cta-secondary cta-secondary-invert">
              {copy.secondaryCta}
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
