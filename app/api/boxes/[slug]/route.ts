import { NextResponse } from 'next/server'
import { parseCmsLocale } from '@/lib/cms/helpers'
import { getBoxDetailData } from '@/lib/server/cms-public'

export async function GET(request: Request, context: { params: Promise<{ slug: string }> }) {
  const { searchParams } = new URL(request.url)
  const locale = parseCmsLocale(searchParams.get('locale'))
  const { slug } = await context.params
  const data = await getBoxDetailData(locale, slug)

  if (!data.box) {
    return NextResponse.json(
      {
        ok: false,
        code: 'BOX_NOT_FOUND',
        message: '対象のギフトボックスが見つかりません。',
      },
      { status: 404 },
    )
  }

  return NextResponse.json(data)
}
