'use client'

import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { contentStatusOptions } from '@/lib/cms/admin-forms'

type OptionItem = {
  id: string
  label: string
}

type SortableItem = {
  id: string
  sortOrder: number
  isPrimary?: boolean
}

type BoxEditorValue = {
  slug: string
  titleJa: string
  titleZhCn: string
  shortTitleJa: string
  shortTitleZhCn: string
  issueLabelJa: string
  issueLabelZhCn: string
  themeLabelJa: string
  themeLabelZhCn: string
  summaryJa: string
  summaryZhCn: string
  descriptionJa: string
  descriptionZhCn: string
  coverImageUrl: string
  heroImageUrl: string
  regionNameJa: string
  regionNameZhCn: string
  status: string
  availableFrom: string
  availableTo: string
  homeBadgeJa: string
  homeBadgeZhCn: string
  homeTitleJa: string
  homeTitleZhCn: string
  homeSubtitleJa: string
  homeSubtitleZhCn: string
  homeSummaryJa: string
  homeSummaryZhCn: string
  primaryCtaLabelJa: string
  primaryCtaLabelZhCn: string
  primaryCtaLink: string
  secondaryCtaLabelJa: string
  secondaryCtaLabelZhCn: string
  secondaryCtaLink: string
  sakeLinks: SortableItem[]
  recipeLinks: SortableItem[]
  videoLinks: SortableItem[]
}

function RelationEditor({
  title,
  options,
  value,
  onChange,
  supportsPrimary,
}: {
  title: string
  options: OptionItem[]
  value: SortableItem[]
  onChange: (next: SortableItem[]) => void
  supportsPrimary?: boolean
}) {
  const [selectedId, setSelectedId] = useState(options[0]?.id ?? '')

  const selectedMap = useMemo(() => new Set(value.map((item) => item.id)), [value])

  function addItem() {
    if (!selectedId || selectedMap.has(selectedId)) {
      return
    }

    onChange([
      ...value,
      {
        id: selectedId,
        sortOrder: value.length + 1,
        isPrimary: supportsPrimary ? value.length === 0 : undefined,
      },
    ])
  }

  function updateItem(index: number, nextValue: Partial<SortableItem>) {
    onChange(
      value.map((item, itemIndex) => {
        if (itemIndex !== index) {
          return item
        }

        return {
          ...item,
          ...nextValue,
        }
      }),
    )
  }

  function setPrimary(index: number) {
    onChange(
      value.map((item, itemIndex) => ({
        ...item,
        isPrimary: itemIndex === index,
      })),
    )
  }

  function removeItem(index: number) {
    const next = value.filter((_, itemIndex) => itemIndex !== index).map((item, itemIndex) => ({
      ...item,
      sortOrder: itemIndex + 1,
      isPrimary: supportsPrimary ? item.isPrimary && itemIndex === 0 : item.isPrimary,
    }))

    if (supportsPrimary && next.length > 0 && !next.some((item) => item.isPrimary)) {
      next[0] = {
        ...next[0],
        isPrimary: true,
      }
    }

    onChange(next)
  }

  return (
    <section className="space-y-4 rounded-[1.5rem] border border-line bg-white/80 p-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <h3 className="text-lg font-semibold text-stone-950">{title}</h3>
        <div className="flex gap-2">
          <select value={selectedId} onChange={(event) => setSelectedId(event.target.value)} className="field-shell min-w-56">
            {options.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
          <button type="button" onClick={addItem} className="cta-secondary">
            追加
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {value.length === 0 ? <p className="text-sm text-stone-500">まだ関連付けがありません。</p> : null}
        {value.map((item, index) => (
          <div key={`${item.id}-${index}`} className="grid gap-3 rounded-xl border border-line bg-stone-50 p-4 md:grid-cols-[1fr_9rem_8rem_auto] md:items-center">
            <p className="text-sm font-medium text-stone-800">{options.find((option) => option.id === item.id)?.label ?? item.id}</p>
            <label className="space-y-1 text-xs text-stone-500">
              <span>表示順</span>
              <input
                type="number"
                min={1}
                className="field-shell"
                value={item.sortOrder}
                onChange={(event) => updateItem(index, { sortOrder: Number(event.target.value || 1) })}
              />
            </label>
            {supportsPrimary ? (
              <label className="flex items-center gap-2 text-sm text-stone-700">
                <input type="checkbox" checked={Boolean(item.isPrimary)} onChange={() => setPrimary(index)} />
                <span>主項目</span>
              </label>
            ) : (
              <div />
            )}
            <button type="button" onClick={() => removeItem(index)} className="cta-secondary">
              削除
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}

function LocalizedField({
  label,
  value,
  onChange,
  textarea,
}: {
  label: string
  value: string
  onChange: (next: string) => void
  textarea?: boolean
}) {
  return (
    <label className="space-y-2 text-sm text-stone-700">
      <span>{label}</span>
      {textarea ? (
        <textarea rows={5} className="field-shell min-h-32" value={value} onChange={(event) => onChange(event.target.value)} />
      ) : (
        <input type="text" className="field-shell" value={value} onChange={(event) => onChange(event.target.value)} />
      )}
    </label>
  )
}

export function OpsBoxEditor({
  initialValue,
  submitMethod,
  submitUrl,
  backHref,
  options,
}: {
  initialValue: BoxEditorValue
  submitMethod: 'POST' | 'PATCH'
  submitUrl: string
  backHref: string
  options: {
    sakes: OptionItem[]
    recipes: OptionItem[]
    videos: OptionItem[]
  }
}) {
  const router = useRouter()
  const [form, setForm] = useState(initialValue)
  const [status, setStatus] = useState<{ tone: 'success' | 'error'; message: string } | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const isEdit = submitMethod === 'PATCH'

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
        body: JSON.stringify({
          ...form,
        }),
      })

      const payload = (await response.json().catch(() => ({}))) as { message?: string }

      if (!response.ok) {
        setStatus({
          tone: 'error',
          message: payload.message ?? '保存に失敗しました。',
        })
        return
      }

      if (!isEdit) {
        router.push(backHref)
        router.refresh()
        return
      }

      setStatus({
        tone: 'success',
        message: '更新しました。',
      })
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
    if (!confirm('この礼盒をアーカイブしますか。')) {
      return
    }

    setIsSubmitting(true)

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
          <p className="eyebrow">Boxes</p>
          <h2 className="text-2xl font-semibold text-stone-950">{isEdit ? '礼盒を編集' : '礼盒を新規作成'}</h2>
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

      <form className="space-y-6" onSubmit={handleSubmit}>
        <section className="space-y-4 rounded-[1.5rem] border border-line bg-white/80 p-5">
          <h3 className="text-lg font-semibold text-stone-950">基本情報</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <LocalizedField label="スラッグ" value={form.slug} onChange={(value) => setForm((current) => ({ ...current, slug: value }))} />
            <label className="space-y-2 text-sm text-stone-700">
              <span>状態</span>
              <select className="field-shell" value={form.status} onChange={(event) => setForm((current) => ({ ...current, status: event.target.value }))}>
                {contentStatusOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
            <LocalizedField label="タイトル（ja）" value={form.titleJa} onChange={(value) => setForm((current) => ({ ...current, titleJa: value }))} />
            <LocalizedField label="タイトル（zh-CN）" value={form.titleZhCn} onChange={(value) => setForm((current) => ({ ...current, titleZhCn: value }))} />
            <LocalizedField label="短いタイトル（ja）" value={form.shortTitleJa} onChange={(value) => setForm((current) => ({ ...current, shortTitleJa: value }))} />
            <LocalizedField label="短いタイトル（zh-CN）" value={form.shortTitleZhCn} onChange={(value) => setForm((current) => ({ ...current, shortTitleZhCn: value }))} />
            <LocalizedField label="Issue ラベル（ja）" value={form.issueLabelJa} onChange={(value) => setForm((current) => ({ ...current, issueLabelJa: value }))} />
            <LocalizedField label="Issue ラベル（zh-CN）" value={form.issueLabelZhCn} onChange={(value) => setForm((current) => ({ ...current, issueLabelZhCn: value }))} />
            <LocalizedField label="テーマ（ja）" value={form.themeLabelJa} onChange={(value) => setForm((current) => ({ ...current, themeLabelJa: value }))} />
            <LocalizedField label="テーマ（zh-CN）" value={form.themeLabelZhCn} onChange={(value) => setForm((current) => ({ ...current, themeLabelZhCn: value }))} />
            <LocalizedField label="地域（ja）" value={form.regionNameJa} onChange={(value) => setForm((current) => ({ ...current, regionNameJa: value }))} />
            <LocalizedField label="地域（zh-CN）" value={form.regionNameZhCn} onChange={(value) => setForm((current) => ({ ...current, regionNameZhCn: value }))} />
            <label className="space-y-2 text-sm text-stone-700">
              <span>公開開始</span>
              <input
                type="datetime-local"
                className="field-shell"
                value={form.availableFrom}
                onChange={(event) => setForm((current) => ({ ...current, availableFrom: event.target.value }))}
              />
            </label>
            <label className="space-y-2 text-sm text-stone-700">
              <span>公開終了</span>
              <input
                type="datetime-local"
                className="field-shell"
                value={form.availableTo}
                onChange={(event) => setForm((current) => ({ ...current, availableTo: event.target.value }))}
              />
            </label>
            <LocalizedField label="カバー画像 URL" value={form.coverImageUrl} onChange={(value) => setForm((current) => ({ ...current, coverImageUrl: value }))} />
            <LocalizedField label="ヒーロー画像 URL" value={form.heroImageUrl} onChange={(value) => setForm((current) => ({ ...current, heroImageUrl: value }))} />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <LocalizedField label="概要（ja）" value={form.summaryJa} onChange={(value) => setForm((current) => ({ ...current, summaryJa: value }))} textarea />
            <LocalizedField label="概要（zh-CN）" value={form.summaryZhCn} onChange={(value) => setForm((current) => ({ ...current, summaryZhCn: value }))} textarea />
            <LocalizedField label="説明（ja）" value={form.descriptionJa} onChange={(value) => setForm((current) => ({ ...current, descriptionJa: value }))} textarea />
            <LocalizedField label="説明（zh-CN）" value={form.descriptionZhCn} onChange={(value) => setForm((current) => ({ ...current, descriptionZhCn: value }))} textarea />
          </div>
        </section>

        <section className="space-y-4 rounded-[1.5rem] border border-line bg-white/80 p-5">
          <h3 className="text-lg font-semibold text-stone-950">首頁表示</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <LocalizedField label="Badge（ja）" value={form.homeBadgeJa} onChange={(value) => setForm((current) => ({ ...current, homeBadgeJa: value }))} />
            <LocalizedField label="Badge（zh-CN）" value={form.homeBadgeZhCn} onChange={(value) => setForm((current) => ({ ...current, homeBadgeZhCn: value }))} />
            <LocalizedField label="タイトル（ja）" value={form.homeTitleJa} onChange={(value) => setForm((current) => ({ ...current, homeTitleJa: value }))} />
            <LocalizedField label="タイトル（zh-CN）" value={form.homeTitleZhCn} onChange={(value) => setForm((current) => ({ ...current, homeTitleZhCn: value }))} />
            <LocalizedField label="副題（ja）" value={form.homeSubtitleJa} onChange={(value) => setForm((current) => ({ ...current, homeSubtitleJa: value }))} />
            <LocalizedField label="副題（zh-CN）" value={form.homeSubtitleZhCn} onChange={(value) => setForm((current) => ({ ...current, homeSubtitleZhCn: value }))} />
            <LocalizedField label="概要（ja）" value={form.homeSummaryJa} onChange={(value) => setForm((current) => ({ ...current, homeSummaryJa: value }))} textarea />
            <LocalizedField label="概要（zh-CN）" value={form.homeSummaryZhCn} onChange={(value) => setForm((current) => ({ ...current, homeSummaryZhCn: value }))} textarea />
            <LocalizedField label="主 CTA（ja）" value={form.primaryCtaLabelJa} onChange={(value) => setForm((current) => ({ ...current, primaryCtaLabelJa: value }))} />
            <LocalizedField label="主 CTA（zh-CN）" value={form.primaryCtaLabelZhCn} onChange={(value) => setForm((current) => ({ ...current, primaryCtaLabelZhCn: value }))} />
            <LocalizedField label="主 CTA リンク" value={form.primaryCtaLink} onChange={(value) => setForm((current) => ({ ...current, primaryCtaLink: value }))} />
            <LocalizedField label="副 CTA（ja）" value={form.secondaryCtaLabelJa} onChange={(value) => setForm((current) => ({ ...current, secondaryCtaLabelJa: value }))} />
            <LocalizedField label="副 CTA（zh-CN）" value={form.secondaryCtaLabelZhCn} onChange={(value) => setForm((current) => ({ ...current, secondaryCtaLabelZhCn: value }))} />
            <LocalizedField label="副 CTA リンク" value={form.secondaryCtaLink} onChange={(value) => setForm((current) => ({ ...current, secondaryCtaLink: value }))} />
          </div>
        </section>

        <RelationEditor title="関連酒" options={options.sakes} value={form.sakeLinks} onChange={(value) => setForm((current) => ({ ...current, sakeLinks: value }))} supportsPrimary />
        <RelationEditor title="関連食譜カード" options={options.recipes} value={form.recipeLinks} onChange={(value) => setForm((current) => ({ ...current, recipeLinks: value }))} />
        <RelationEditor title="関連動画" options={options.videos} value={form.videoLinks} onChange={(value) => setForm((current) => ({ ...current, videoLinks: value }))} supportsPrimary />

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
