import type { CmsLocale } from '@/lib/cms/types'
import { isLocale } from '@/lib/site'

export function parseCmsLocale(value: string | null | undefined): CmsLocale {
  if (isLocale(value)) {
    return value
  }

  return 'ja'
}

export function pickLocalizedText(locale: CmsLocale, ja: string | null | undefined, zhCn: string | null | undefined) {
  if (ja && ja.trim().length > 0) {
    return ja
  }

  if (locale === 'zh-CN' && zhCn && zhCn.trim().length > 0) {
    return zhCn
  }

  return zhCn ?? ''
}

export function pickLocalizedNullableText(locale: CmsLocale, ja: string | null | undefined, zhCn: string | null | undefined) {
  const value = pickLocalizedText(locale, ja, zhCn).trim()
  return value.length > 0 ? value : null
}

export function toIsoString(value: Date | null | undefined) {
  return value ? value.toISOString() : null
}

export function getYoutubeVideoId(urlOrId: string) {
  const value = urlOrId.trim()

  if (!value) {
    return ''
  }

  if (!value.includes('http')) {
    return value
  }

  try {
    const url = new URL(value)

    if (url.hostname.includes('youtu.be')) {
      return url.pathname.replace('/', '')
    }

    if (url.searchParams.get('v')) {
      return url.searchParams.get('v') ?? ''
    }

    const parts = url.pathname.split('/').filter(Boolean)
    return parts.at(-1) ?? ''
  } catch {
    return ''
  }
}

export function getYoutubeThumbnail(videoId: string) {
  if (!videoId) {
    return null
  }

  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
}

type UnknownRecord = Record<string, unknown>

function asRecord(value: unknown): UnknownRecord | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return null
  }

  return value as UnknownRecord
}

function asText(value: unknown) {
  return typeof value === 'string' ? value.trim() : ''
}

function asNullableText(value: unknown) {
  const next = asText(value)
  return next.length > 0 ? next : null
}

export function parseLocalizedItems(value: unknown, locale: CmsLocale) {
  if (!Array.isArray(value)) {
    return []
  }

  return value
    .map((item) => {
      const record = asRecord(item)

      if (!record) {
        return null
      }

      const label = asNullableText(record.labelJa) ?? asNullableText(record.label) ?? ''
      const title = pickLocalizedText(locale, asText(record.titleJa) || asText(record.title), asText(record.titleZhCn))
      const summary = pickLocalizedNullableText(
        locale,
        asNullableText(record.summaryJa) ?? asNullableText(record.summary),
        asNullableText(record.summaryZhCn),
      )
      const imageUrl = asNullableText(record.imageUrl)

      if (!title) {
        return null
      }

      return {
        label,
        title,
        summary,
        imageUrl,
      }
    })
    .filter((item): item is { label: string; title: string; summary: string | null; imageUrl: string | null } => Boolean(item))
}

export function parseLocalizedSteps(value: unknown, locale: CmsLocale) {
  if (!Array.isArray(value)) {
    return []
  }

  return value
    .map((item, index) => {
      const record = asRecord(item)

      if (!record) {
        return null
      }

      const step = asNullableText(record.step) ?? String(index + 1).padStart(2, '0')
      const title = pickLocalizedText(locale, asText(record.titleJa) || asText(record.title), asText(record.titleZhCn))
      const summary = pickLocalizedNullableText(
        locale,
        asNullableText(record.summaryJa) ?? asNullableText(record.summary),
        asNullableText(record.summaryZhCn),
      )
      const imageUrl = asNullableText(record.imageUrl)

      if (!title) {
        return null
      }

      return {
        step,
        title,
        summary,
        imageUrl,
      }
    })
    .filter((item): item is { step: string; title: string; summary: string | null; imageUrl: string | null } => Boolean(item))
}
