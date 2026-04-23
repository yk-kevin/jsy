'use client'

import { useEffect, useState } from 'react'

export type AuthPreviewSession = {
  email: string
  name?: string
  nickname?: string
  displayName?: string
}

type SessionApiPayload = {
  ok?: boolean
  user?: {
    email?: string
    name?: string
    nickname?: string
    displayName?: string
  }
}

const EVENT_NAME = 'giftbox-auth-preview-change'
let cachedSession: AuthPreviewSession | null = null

function toSession(payload: SessionApiPayload) {
  if (!payload.ok || !payload.user?.email) {
    return null
  }

  return {
    email: payload.user.email,
    name: payload.user.name,
    nickname: payload.user.nickname,
    displayName: payload.user.displayName,
  }
}

function emitChange() {
  window.dispatchEvent(new Event(EVENT_NAME))
}

export function writeAuthPreviewSession(session: AuthPreviewSession) {
  cachedSession = session

  if (typeof window !== 'undefined') {
    emitChange()
  }
}

export function clearAuthPreviewSession() {
  cachedSession = null

  if (typeof window !== 'undefined') {
    emitChange()
    void fetch('/api/auth/logout', {
      method: 'POST',
    }).finally(() => {
      emitChange()
    })
  }
}

export function useAuthPreviewSession() {
  const [session, setSession] = useState<AuthPreviewSession | null>(cachedSession)

  useEffect(() => {
    const fetchSession = async () => {
      try {
        const response = await fetch('/api/auth/session', {
          cache: 'no-store',
          credentials: 'same-origin',
        })

        if (!response.ok) {
          cachedSession = null
          setSession(null)
          return
        }

        const payload = (await response.json().catch(() => ({}))) as SessionApiPayload
        const nextSession = toSession(payload)

        cachedSession = nextSession
        setSession(nextSession)
      } catch {
        setSession(cachedSession)
      }
    }

    const sync = () => {
      void fetchSession()
    }

    sync()
    window.addEventListener(EVENT_NAME, sync)

    return () => {
      window.removeEventListener(EVENT_NAME, sync)
    }
  }, [])

  return session
}
