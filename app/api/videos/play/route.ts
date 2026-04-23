import { NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { recordVideoPlay } from '@/lib/server/cms-public'

const playSchema = z.object({
  videoId: z.string().min(1).optional(),
  slug: z.string().min(1).optional(),
})

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const parsed = playSchema.safeParse(body)

  if (!parsed.success || (!parsed.data.videoId && !parsed.data.slug)) {
    return NextResponse.json(
      {
        ok: false,
        code: 'VIDEO_PLAY_INVALID',
        message: '再生対象の動画を確認してください。',
      },
      { status: 400 },
    )
  }

  const video = await prisma.videoContent.findFirst({
    where: parsed.data.videoId ? { id: parsed.data.videoId } : { slug: parsed.data.slug },
    select: {
      id: true,
    },
  })

  if (!video) {
    return NextResponse.json(
      {
        ok: false,
        code: 'VIDEO_NOT_FOUND',
        message: '対象の動画が見つかりません。',
      },
      { status: 404 },
    )
  }

  await recordVideoPlay(video.id)

  return NextResponse.json({
    ok: true,
  })
}
