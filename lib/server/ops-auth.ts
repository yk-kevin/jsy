import { createHash, timingSafeEqual } from 'node:crypto'
import { cookies } from 'next/headers'
import type { NextRequest } from 'next/server'
import { shouldUseSecureCookies } from '@/lib/server/request'

const DEFAULT_COOKIE_NAME = 'giftbox_ops_session'
const OPS_SESSION_TTL_HOURS = 8

function getCookieName() {
  return process.env.OPS_SESSION_COOKIE_NAME || DEFAULT_COOKIE_NAME
}

function getAccessToken() {
  return process.env.OPS_ACCESS_TOKEN || ''
}

function hashToken(token: string) {
  return createHash('sha256').update(token).digest('hex')
}

function safeCompare(left: string, right: string) {
  const leftBuffer = Buffer.from(left)
  const rightBuffer = Buffer.from(right)

  if (leftBuffer.length !== rightBuffer.length) {
    return false
  }

  return timingSafeEqual(leftBuffer, rightBuffer)
}

function getExpiresAt() {
  const expiresAt = new Date()
  expiresAt.setHours(expiresAt.getHours() + OPS_SESSION_TTL_HOURS)

  return expiresAt
}

export function isOpsAuthConfigured() {
  return getAccessToken().length >= 16
}

export function verifyOpsAccessToken(token: string) {
  const accessToken = getAccessToken()

  if (!isOpsAuthConfigured()) {
    return false
  }

  return safeCompare(hashToken(token), hashToken(accessToken))
}

export async function createOpsSession(input: Request | NextRequest) {
  const cookieStore = await cookies()

  cookieStore.set(getCookieName(), hashToken(getAccessToken()), {
    httpOnly: true,
    sameSite: 'lax',
    secure: shouldUseSecureCookies(input),
    path: '/',
    expires: getExpiresAt(),
  })
}

export async function clearOpsSession() {
  const cookieStore = await cookies()
  cookieStore.delete(getCookieName())
}

export async function hasOpsSession() {
  if (!isOpsAuthConfigured()) {
    return false
  }

  const cookieStore = await cookies()
  const sessionValue = cookieStore.get(getCookieName())?.value

  if (!sessionValue) {
    return false
  }

  return safeCompare(sessionValue, hashToken(getAccessToken()))
}
