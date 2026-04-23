import { NextResponse } from 'next/server'
import { parseCmsLocale } from '@/lib/cms/helpers'
import { getVideoDetailData } from '@/lib/server/cms-public'

export async function GET(request: Request, context: { params: Promise<{ slug: string }> }) {
  const { searchParams } = new URL(request.url)
  const locale = parseCmsLocale(searchParams.get('locale'))
  const { slug } = await context.params
  const data = await getVideoDetailData(locale, slug)

  if (!data.video) {
    return NextResponse.json(
      {
        ok: false,
        code: 'VIDEO_NOT_FOUND',
        message: '対象の動画が見つかりません。',
      },
      { status: 404 },
    )
  }

  return NextResponse.json(data)
}
