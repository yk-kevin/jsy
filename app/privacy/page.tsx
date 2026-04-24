'use client'

import { useLocale } from '@/components/locale-provider'

const privacyCopy = {
  ja: {
    title: 'プライバシーポリシー',
    description:
      '正式な法務文面はサービス条件確定後に整備します。第一版ではお問い合わせ、会員登録、メルマガ登録で取得する情報の取り扱いを明示できる枠を用意します。',
  },
  'zh-CN': {
    title: 'プライバシーポリシー',
    description:
      '正式な法務文面はサービス条件確定後に整備します。第一版ではお問い合わせ、会員登録、メルマガ登録で取得する情報の取り扱いを明示できる枠を用意します。',
  },
} as const

export default function PrivacyPage() {
  const { locale } = useLocale()
  const copy = privacyCopy[locale]

  return (
    <div className="section-space">
      <div className="container-page max-w-3xl">
        <div className="soft-panel space-y-4">
          <h1 className="text-3xl font-semibold text-stone-950">{copy.title}</h1>
          <p className="section-copy">{copy.description}</p>
        </div>
      </div>
    </div>
  )
}
