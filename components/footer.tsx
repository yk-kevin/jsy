'use client'

import Link from 'next/link'
import { useLocale } from '@/components/locale-provider'
import { siteConfig } from '@/lib/site'

export function Footer() {
  const { locale } = useLocale()
  const footerCopy = siteConfig.footer[locale]
  const navItems = siteConfig.nav[locale]

  return (
    <footer className="border-t border-line bg-white">
      <div className="container-page grid gap-10 py-12 lg:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr]">
        <div className="space-y-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-stone-500">{footerCopy.note}</p>
          <p className="text-2xl font-semibold text-stone-950" style={{ fontFamily: "'Hiragino Mincho ProN', 'Yu Mincho', serif" }}>
            {siteConfig.name}
          </p>
          <p className="max-w-md text-sm leading-7 text-stone-600">{footerCopy.description}</p>
          <p className="border-l-2 border-amber-700 pl-3 text-xs leading-6 text-stone-500">{footerCopy.alcoholNotice}</p>
        </div>

        <div className="space-y-4">
          <h2 className="text-sm font-semibold text-stone-950">{footerCopy.service}</h2>
          <nav className="grid gap-3 text-sm text-stone-600">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-stone-950">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="space-y-4">
          <h2 className="text-sm font-semibold text-stone-950">{footerCopy.legal}</h2>
          <nav className="grid gap-3 text-sm text-stone-600">
            <Link href="/privacy" className="transition hover:text-stone-950">
              {footerCopy.privacy}
            </Link>
            <Link href="/terms" className="transition hover:text-stone-950">
              {footerCopy.terms}
            </Link>
            <Link href="/contact" className="transition hover:text-stone-950">
              {footerCopy.contact}
            </Link>
          </nav>
        </div>

        <div className="space-y-4">
          <h2 className="text-sm font-semibold text-stone-950">{footerCopy.socialLabel}</h2>
          <div className="flex flex-wrap gap-2">
            {siteConfig.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="rounded border border-line px-3 py-2 text-xs font-medium text-stone-600 transition hover:border-stone-900 hover:text-stone-950"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
