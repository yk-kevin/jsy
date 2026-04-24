'use client'

import Link from 'next/link'
import { clearAuthPreviewSession, useAuthPreviewSession } from '@/components/auth-preview-session'
import { useLocale } from '@/components/locale-provider'
import { siteConfig } from '@/lib/site'

const authUiCopy = {
  ja: {
    mypage: 'マイページ',
    logout: 'ログアウト',
    hello: 'ようこそ',
  },
  'zh-CN': {
    mypage: 'マイページ',
    logout: 'ログアウト',
    hello: 'ようこそ',
  },
} as const

export function Header() {
  const { locale } = useLocale()
  const session = useAuthPreviewSession()
  const navItems = siteConfig.nav[locale]
  const authCopy = siteConfig.auth[locale]
  const headerCopy = siteConfig.header[locale]
  const localAuthCopy = authUiCopy[locale]
  const displayName = session?.nickname || session?.name || session?.email

  return (
    <header className="site-header">
      <div className="container-page flex flex-col gap-4 py-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex items-start justify-between gap-4">
          <Link href="/" className="brand-mark" aria-label={siteConfig.name}>
            <img src="/assets/home/brand/logo-mark.svg" alt="" aria-hidden="true" />
            <span className="brand-copy">
              <strong>{siteConfig.name}</strong>
              <small>{headerCopy.tagline}</small>
            </span>
          </Link>

        </div>

        <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:gap-8">
          <nav className="site-nav">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-2">
            {session ? (
              <>
                <span className="hidden rounded-full bg-white px-4 py-2 text-sm text-stone-600 lg:inline-flex">
                  {localAuthCopy.hello} {displayName}
                </span>
                <Link href="/mypage" className="header-link-pill">
                  {localAuthCopy.mypage}
                </Link>
                <button type="button" onClick={() => clearAuthPreviewSession()} className="header-outline-pill">
                  {localAuthCopy.logout}
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="header-link-pill">
                  {authCopy.login}
                </Link>
                <Link href="/register" className="header-register-pill">
                  {authCopy.register}
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
