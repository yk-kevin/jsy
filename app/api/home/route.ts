import { NextResponse } from 'next/server'
import { parseCmsLocale } from '@/lib/cms/helpers'
import { getHomePageData } from '@/lib/server/cms-public'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const locale = parseCmsLocale(searchParams.get('locale'))
  const data = await getHomePageData(locale)

  return NextResponse.json(data)
}
