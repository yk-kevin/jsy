import { createHash, randomBytes } from 'node:crypto'
import { cookies } from 'next/headers'
import { prisma } from '@/lib/prisma'

const DEFAULT_COOKIE_NAME = 'giftbox_session'
const SESSION_TTL_DAYS = 30

type SessionMetadata = {
  ipAddress?: string | null
  userAgent?: string | null
}

function getCookieName() {
  return process.env.SESSION_COOKIE_NAME || DEFAULT_COOKIE_NAME
}

function hashToken(token: string) {
  return createHash('sha256').update(token).digest('hex')
}

function getExpiresAt() {
  const expiresAt = new Date()
  expiresAt.setDate(expiresAt.getDate() + SESSION_TTL_DAYS)

  return expiresAt
}

export async function createUserSession(userId: string, metadata?: SessionMetadata) {
  const token = randomBytes(32).toString('hex')
  const expiresAt = getExpiresAt()

  await prisma.session.create({
    data: {
      userId,
      tokenHash: hashToken(token),
      expiresAt,
      ipAddress: metadata?.ipAddress || null,
      userAgent: metadata?.userAgent || null,
    },
  })

  const cookieStore = await cookies()

  cookieStore.set(getCookieName(), token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    expires: expiresAt,
  })
}

export async function clearUserSession() {
  const cookieStore = await cookies()
  const token = cookieStore.get(getCookieName())?.value

  if (token) {
    await prisma.session.deleteMany({
      where: {
        tokenHash: hashToken(token),
      },
    })
  }

  cookieStore.delete(getCookieName())
}

export async function getCurrentUser() {
  const cookieStore = await cookies()
  const token = cookieStore.get(getCookieName())?.value

  if (!token) {
    return null
  }

  const session = await prisma.session.findFirst({
    where: {
      tokenHash: hashToken(token),
      expiresAt: {
        gt: new Date(),
      },
      revokedAt: null,
    },
    include: {
      user: true,
    },
  })

  if (!session) {
    cookieStore.delete(getCookieName())
    return null
  }

  await prisma.session.update({
    where: {
      id: session.id,
    },
    data: {
      lastAccessedAt: new Date(),
    },
  })

  return session.user
}
