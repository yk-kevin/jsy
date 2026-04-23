import { NextResponse } from 'next/server'
import { parseCmsLocale } from '@/lib/cms/helpers'
import { getVideoListData } from '@/lib/server/cms-public'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const locale = parseCmsLocale(searchParams.get('locale'))
  const data = await getVideoListData(locale)

  return NextResponse.json(data)
}
