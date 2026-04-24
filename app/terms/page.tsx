'use client'

import { useLocale } from '@/components/locale-provider'

const termsCopy = {
  ja: {
    title: '利用規約',
    description:
      '正式な提供条件、会員規約、配送・スキップ・解約に関する詳細条件は、運用ルール確定後に追記します。',
  },
  'zh-CN': {
    title: '利用規約',
    description:
      '正式な提供条件、会員規約、配送・スキップ・解約に関する詳細条件は、運用ルール確定後に追記します。',
  },
} as const

export default function TermsPage() {
  const { locale } = useLocale()
  const copy = termsCopy[locale]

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
