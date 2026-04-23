import type { Metadata } from 'next'
import './globals.css'
import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { LocaleProvider } from '@/components/locale-provider'
import { siteConfig } from '@/lib/site'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: siteConfig.name,
  description: siteConfig.description,
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    type: 'website',
    locale: 'ja_JP',
    images: [
      {
        url: '/assets/home/hero/hero-main.webp',
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>
        <LocaleProvider>
          <div className="min-h-screen">
            <Header />
            <main>{children}</main>
            <Footer />
          </div>
        </LocaleProvider>
      </body>
    </html>
  )
}
