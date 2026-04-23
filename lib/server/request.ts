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
