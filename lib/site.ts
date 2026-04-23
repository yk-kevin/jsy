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
      { href: '/service', label: 'サービスについて' },
      { href: '/experience', label: '体験内容' },
      { href: '/videos', label: '動画・レシピ' },
      { href: '/faq', label: 'よくある質問' },
      { href: '/contact', label: 'お問い合わせ' },
    ],
    'zh-CN': [
      { href: '/service', label: '服务介绍' },
      { href: '/experience', label: '体验内容' },
      { href: '/videos', label: '视频与食谱' },
      { href: '/faq', label: '常见问题' },
      { href: '/contact', label: '联系我们' },
    ],
  },
  auth: {
    ja: {
      login: 'ログイン',
      register: '会員登録',
    },
    'zh-CN': {
      login: '登录',
      register: '会员注册',
    },
  },
  localeSwitch: {
    ja: {
      label: '表示言語',
      ja: '日本語',
      zh: '簡体中文（テスト）',
    },
    'zh-CN': {
      label: '语言',
      ja: '日语',
      zh: '简体中文（测试）',
    },
  },
  footer: {
    ja: {
      note: '日本酒と食の体験を届けるギフトボックスサービスサイト',
      description: '地域の酒蔵、郷土料理、レシピ動画をひとつにつなぎ、開封後も続く食卓体験としてお届けします。',
      service: 'サービス',
      legal: '法務・お問い合わせ',
      privacy: 'プライバシーポリシー',
      terms: '利用規約',
      contact: 'お問い合わせ',
      socialLabel: '動画・SNS導線',
      alcoholNotice: '20歳未満の方への酒類販売は行いません。',
    },
    'zh-CN': {
      note: '面向日本市场的内容型礼盒服务网站',
      description: '把地域酒藏、地方料理和食谱视频连接起来，形成开箱后仍会继续的餐桌体验。',
      service: '服务',
      legal: '法律与联系',
      privacy: '隐私政策',
      terms: '使用条款',
      contact: '联系我们',
      socialLabel: '视频与社媒入口',
      alcoholNotice: '不向未满20岁用户销售酒类。',
    },
  },
} as const
