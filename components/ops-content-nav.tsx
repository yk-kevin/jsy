'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navItems = [
  { href: '/ops', label: 'ダッシュボード' },
  { href: '/ops/content', label: 'CMS 概要' },
  { href: '/ops/content/home-settings', label: 'Home Settings' },
  { href: '/ops/content/news', label: 'News' },
  { href: '/ops/content/concepts', label: 'Concepts' },
  { href: '/ops/content/boxes', label: 'Boxes' },
  { href: '/ops/content/sakes', label: 'Sakes' },
  { href: '/ops/content/recipes', label: 'Recipe Cards' },
  { href: '/ops/content/videos', label: 'Videos' },
  { href: '/ops/content/service-page', label: 'Service Page' },
  { href: '/ops/content/experience-page', label: 'Experience Page' },
  { href: '/ops/content/video-page-settings', label: 'Video Page' },
  { href: '/ops/content/faq', label: 'FAQ Items' },
  { href: '/ops/content/faq-page', label: 'FAQ Page' },
] as const

export function OpsContentNav() {
  const pathname = usePathname()

  return (
    <nav className="grid gap-2">
      {navItems.map((item) => {
        const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`)

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`rounded-lg border px-4 py-3 text-sm transition ${
              isActive
                ? 'border-stone-950 bg-stone-950 text-white'
                : 'border-line bg-white text-stone-700 hover:border-stone-400 hover:text-stone-950'
            }`}
          >
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}
