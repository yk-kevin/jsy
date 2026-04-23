import { NextResponse } from 'next/server'
import { parseCmsLocale } from '@/lib/cms/helpers'
import { getFaqPageData } from '@/lib/server/cms-public'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const locale = parseCmsLocale(searchParams.get('locale'))
  const homeOnly = searchParams.get('home') === '1'
  const data = await getFaqPageData(locale, homeOnly)

  return NextResponse.json(data)
}
