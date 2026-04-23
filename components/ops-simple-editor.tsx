'use client'

import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import type { AdminFieldConfig } from '@/lib/cms/admin-forms'

type EditorValue = string | number | boolean | null | undefined

function formatValue(type: AdminFieldConfig['type'], value: EditorValue) {
  if (type === 'checkbox') {
    return Boolean(value)
  }

  if (type === 'number') {
    return typeof value === 'number' ? String(value) : value ? String(value) : '0'
  }

  if (type === 'datetime-local' && typeof value === 'string' && value) {
    return value.slice(0, 16)
  }

  return typeof value === 'string' ? value : ''
}

export function OpsSimpleEditor({
  resource,
  title,
  fields,
  initialValue,
  submitMethod,
  submitUrl,
  backHref,
  fieldOptions,
}: {
  resource: string
  title: string
  fields: AdminFieldConfig[]
  initialValue: Record<string, EditorValue>
  submitMethod: 'POST' | 'PATCH'
  submitUrl: string
  backHref: string
  fieldOptions?: Record<string, Array<{ label: string; value: string }>>
}) {
  const router = useRouter()
  const [form, setForm] = useState<Record<string, EditorValue>>(initialValue)
  const [status, setStatus] = useState<{ tone: 'success' | 'error'; message: string } | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const isEdit = submitMethod === 'PATCH'

  const body = useMemo(() => {
    const next: Record<string, EditorValue> = {}

    for (const field of fields) {
      const rawValue = form[field.name]

      if (field.type === 'number') {
        next[field.name] = Number(rawValue || 0)
        continue
      }

      if (field.type === 'checkbox') {
        next[field.name] = Boolean(rawValue)
        continue
      }

      next[field.name] = typeof rawValue === 'string' ? rawValue : ''
    }

    return next
  }, [fields, form])

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmitting(true)
    setStatus(null)

    try {
      const response = await fetch(submitUrl, {
        method: submitMethod,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      })

      const payload = (await response.json().catch(() => ({}))) as { message?: string }

      if (!response.ok) {
        setStatus({
          tone: 'error',
          message: payload.message ?? '保存に失敗しました。',
        })
        return
      }

      setStatus({
        tone: 'success',
        message: isEdit ? '更新しました。' : '作成しました。',
      })

      if (!isEdit) {
        router.push(backHref)
        router.refresh()
        return
      }

      router.refresh()
    } catch {
      setStatus({
        tone: 'error',
        message: '通信に失敗しました。時間を置いて再度お試しください。',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleArchive() {
    if (!confirm('このデータをアーカイブしますか。')) {
      return
    }

    setIsSubmitting(true)
    setStatus(null)

    try {
      const response = await fetch(submitUrl, {
        method: 'DELETE',
      })
      const payload = (await response.json().catch(() => ({}))) as { message?: string }

      if (!response.ok) {
        setStatus({
          tone: 'error',
          message: payload.message ?? 'アーカイブに失敗しました。',
        })
        return
      }

      router.push(backHref)
      router.refresh()
    } catch {
      setStatus({
        tone: 'error',
        message: '通信に失敗しました。時間を置いて再度お試しください。',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="soft-panel space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <p className="eyebrow">{resource}</p>
          <h2 className="text-2xl font-semibold text-stone-950">{title}</h2>
        </div>
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={() => router.push(backHref)} className="cta-secondary">
            一覧へ戻る
          </button>
          {isEdit ? (
            <button type="button" onClick={handleArchive} disabled={isSubmitting} className="cta-secondary">
              アーカイブ
            </button>
          ) : null}
        </div>
      </div>

      <form className="grid gap-5" onSubmit={handleSubmit}>
        {fields.map((field) => (
          <label key={field.name} className="space-y-2 text-sm text-stone-700">
            <span>{field.label}</span>
            {field.type === 'textarea' ? (
              <textarea
                rows={5}
                className="field-shell min-h-36"
                value={formatValue(field.type, form[field.name]) as string}
                onChange={(event) => setForm((current) => ({ ...current, [field.name]: event.target.value }))}
              />
            ) : field.type === 'select' ? (
              <select
                className="field-shell"
                value={formatValue(field.type, form[field.name]) as string}
                onChange={(event) => setForm((current) => ({ ...current, [field.name]: event.target.value }))}
              >
                {(fieldOptions?.[field.name] ?? field.options ?? []).map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            ) : field.type === 'checkbox' ? (
              <input
                type="checkbox"
                className="h-5 w-5"
                checked={Boolean(form[field.name])}
                onChange={(event) => setForm((current) => ({ ...current, [field.name]: event.target.checked }))}
              />
            ) : (
              <input
                type={field.type}
                className="field-shell"
                value={formatValue(field.type, form[field.name]) as string}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    [field.name]: field.type === 'number' ? event.target.value : event.target.value,
                  }))
                }
              />
            )}
          </label>
        ))}

        {status ? (
          <div
            className={`rounded-2xl px-4 py-3 text-sm ${
              status.tone === 'success' ? 'border border-emerald-200 bg-emerald-50 text-emerald-700' : 'border border-red-200 bg-red-50 text-red-700'
            }`}
          >
            {status.message}
          </div>
        ) : null}

        <div className="flex flex-wrap gap-3">
          <button type="submit" disabled={isSubmitting} className="cta-primary disabled:cursor-wait disabled:opacity-70">
            {isSubmitting ? '保存中...' : isEdit ? '更新する' : '作成する'}
          </button>
        </div>
      </form>
    </section>
  )
}
