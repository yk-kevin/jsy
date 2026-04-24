export const supportedLocales = ['ja', 'zh-CN'] as const

export type Locale = (typeof supportedLocales)[number]

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && supportedLocales.includes(value as Locale)
}

export const siteConfig = {
  name: '酒と旅するギフトボックス',
  description: '日本酒、郷土料理、レシピ動画をひと箱で届ける体験型ギフトボックスサービスです。',
  socials: [
    { label: 'YouTube', href: 'https://www.youtube.com/' },
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'LINE', href: 'https://line.me/' },
  ],
  header: {
    ja: {
      tagline: 'Gift Box Service',
    },
    'zh-CN': {
      tagline: 'Gift Box Service',
    },
  },
  nav: {
    ja: [
      { href: '/service', label: 'サービス紹介' },
      { href: '/experience', label: '体験内容' },
      { href: '/videos', label: '動画とレシピ' },
      { href: '/faq', label: 'よくある質問' },
      { href: '/contact', label: 'お問い合わせ' },
    ],
    'zh-CN': [
      { href: '/service', label: 'サービス紹介' },
      { href: '/experience', label: '体験内容' },
      { href: '/videos', label: '動画とレシピ' },
      { href: '/faq', label: 'よくある質問' },
      { href: '/contact', label: 'お問い合わせ' },
    ],
  },
  auth: {
    ja: {
      login: 'ログイン',
      register: '会員登録',
    },
    'zh-CN': {
      login: 'ログイン',
      register: '会員登録',
    },
  },
  localeSwitch: {
    ja: {
      label: '表示言語',
      ja: '日本語',
      zh: 'zh-CN（テスト）',
    },
    'zh-CN': {
      label: '表示言語',
      ja: '日本語',
      zh: 'zh-CN（テスト）',
    },
  },
  footer: {
    ja: {
      note: '日本酒と食の体験を届けるギフトボックスサービスサイト',
      description: '地域の酒蔵、郷土料理、レシピ動画をひとつにつなぎ、開封後も続く食卓体験として届けます。',
      service: 'サービス',
      legal: '法務と案内',
      privacy: 'プライバシーポリシー',
      terms: '利用規約',
      contact: 'お問い合わせ',
      socialLabel: '動画とSNS',
      alcoholNotice: '20歳未満の方への酒類販売は行いません。',
    },
    'zh-CN': {
      note: '日本酒と食の体験を届けるギフトボックスサービスサイト',
      description: '地域の酒蔵、郷土料理、レシピ動画をひとつにつなぎ、開封後も続く食卓体験として届けます。',
      service: 'サービス',
      legal: '法務と案内',
      privacy: 'プライバシーポリシー',
      terms: '利用規約',
      contact: 'お問い合わせ',
      socialLabel: '動画とSNS',
      alcoholNotice: '20歳未満の方への酒類販売は行いません。',
    },
  },
} as const
