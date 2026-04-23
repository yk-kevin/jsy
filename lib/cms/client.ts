'use client'

import { useEffect, useState } from 'react'

const defaultErrorMessage = '読み込みに失敗しました。'

export function useCmsJson<T>(url: string) {
  const [data, setData] = useState<T | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    async function run() {
      setIsLoading(true)
      setError(null)

      try {
        const response = await fetch(url, {
          cache: 'no-store',
        })
        const payload = (await response.json().catch(() => null)) as T | { message?: string } | null

        if (!response.ok) {
          if (!cancelled) {
            setError(typeof payload === 'object' && payload && 'message' in payload ? payload.message ?? defaultErrorMessage : defaultErrorMessage)
            setData(null)
          }
          return
        }

        if (!cancelled) {
          setData(payload as T)
        }
      } catch {
        if (!cancelled) {
          setError(defaultErrorMessage)
          setData(null)
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false)
        }
      }
    }

    void run()

    return () => {
      cancelled = true
    }
  }, [url])

  return {
    data,
    isLoading,
    error,
  }
}
