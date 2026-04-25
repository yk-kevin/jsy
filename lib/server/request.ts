import type { NextRequest } from 'next/server'

type HeaderLike = Pick<Headers, 'get'>

function readIpFromHeaders(headers: HeaderLike) {
  const forwardedFor = headers.get('x-forwarded-for')

  if (forwardedFor) {
    return forwardedFor.split(',')[0]?.trim() || null
  }

  return headers.get('x-real-ip')
}

export function getRequestMetadata(input: Request | NextRequest) {
  return {
    ipAddress: readIpFromHeaders(input.headers),
    userAgent: input.headers.get('user-agent'),
  }
}

function readForwardedProto(headers: HeaderLike) {
  const forwardedProto = headers.get('x-forwarded-proto')

  if (!forwardedProto) {
    return null
  }

  return forwardedProto.split(',')[0]?.trim().toLowerCase() || null
}

function readProtocolFromUrl(input: Request | NextRequest) {
  try {
    return new URL(input.url).protocol.replace(':', '').toLowerCase()
  } catch {
    return null
  }
}

export function shouldUseSecureCookies(input: Request | NextRequest) {
  const forwardedProto = readForwardedProto(input.headers)

  if (forwardedProto === 'https') {
    return true
  }

  if (forwardedProto === 'http') {
    return false
  }

  const protocol = readProtocolFromUrl(input)

  if (protocol === 'https') {
    return true
  }

  if (protocol === 'http') {
    return false
  }

  return process.env.NODE_ENV === 'production'
}
