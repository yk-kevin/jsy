'use client'

import { useLocale } from '@/components/locale-provider'

const faqCopy = {
  ja: {
    kicker: 'よくある質問',
    title: '提案段階で先に解消したい不安をまとめます。',
    items: [
      {
        question: 'どのくらいの頻度で届くサービスですか？',
        answer: '第一版の表示では月1回の定期配送を前提にします。最終的な頻度は運用ルール確定後に差し替え可能です。',
      },
      {
        question: 'スキップや休止はできますか？',
        answer: 'MVPでは手続き機能までは実装せず、相談可能な運用方針として説明します。正式条件は導入前に反映します。',
      },
      {
        question: '解約方法はどこで確認できますか？',
        answer: '第一版ではFAQとサービスページで解約に関する案内枠を用意し、正式ルール確定後に文言を更新します。',
      },
      {
        question: '動画は会員限定になりますか？',
        answer: 'MVPでは公開動画として見せます。将来、会員限定動画へ拡張しやすい構成にしておきます。',
      },
      {
        question: 'ギフト用途にも対応できますか？',
        answer: 'はい。贈答シーンを想定した訴求や法人ギフト相談の導線も第一版に含めます。',
      },
    ],
  },
  'zh-CN': {
    kicker: '常见问题',
    title: '先整理提案阶段最需要消除的顾虑。',
    items: [
      { question: '预计是什么样的配送频率？', answer: '当前以前提为每月1次配送设计信息结构，最终频率可在需求确认后调整。' },
      { question: '可以跳过或暂停吗？', answer: 'MVP不做手续功能，先作为可咨询的运营方向说明。' },
      { question: '在哪里确认解约方法？', answer: '第一版会在FAQ和服务页准备说明位置，正式规则确认后更新。' },
      { question: '视频会是会员限定吗？', answer: 'MVP先作为公开视频展示，后续可扩展会员限定内容。' },
      { question: '是否适合礼赠用途？', answer: '是的，Phase 1会把送礼场景和法人咨询入口一起考虑。' },
    ],
  },
} as const

export default function FaqPage() {
  const { locale } = useLocale()
  const copy = faqCopy[locale]

  return (
    <div className="section-space">
      <div className="container-page space-y-10">
        <div className="max-w-3xl space-y-5">
          <p className="eyebrow">{copy.kicker}</p>
          <h1 className="section-title">{copy.title}</h1>
        </div>
        <div className="space-y-4">
          {copy.items.map((item) => (
            <article key={item.question} className="surface-card">
              <h2 className="mb-3 text-xl font-semibold text-stone-950">{item.question}</h2>
              <p className="text-sm leading-7 text-stone-700">{item.answer}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
