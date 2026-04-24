'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { featuredNewsModeOptions } from '@/lib/cms/admin-forms'

type OptionItem = {
  id: string
  label: string
}

type HomeSettingsValue = {
  heroKickerJa: string
  heroKickerZhCn: string
  heroTitleJa: string
  heroTitleZhCn: string
  heroDescriptionJa: string
  heroDescriptionZhCn: string
  heroPrimaryCtaLabelJa: string
  heroPrimaryCtaLabelZhCn: string
  heroPrimaryCtaHref: string
  heroSecondaryCtaLabelJa: string
  heroSecondaryCtaLabelZhCn: string
  heroSecondaryCtaHref: string
  heroNoticeJa: string
  heroNoticeZhCn: string
  heroStat1ValueJa: string
  heroStat1ValueZhCn: string
  heroStat1LabelJa: string
  heroStat1LabelZhCn: string
  heroStat2ValueJa: string
  heroStat2ValueZhCn: string
  heroStat2LabelJa: string
  heroStat2LabelZhCn: string
  heroStat3ValueJa: string
  heroStat3ValueZhCn: string
  heroStat3LabelJa: string
  heroStat3LabelZhCn: string
  featuredVideoKickerJa: string
  featuredVideoKickerZhCn: string
  featuredVideoTitleJa: string
  featuredVideoTitleZhCn: string
  featuredVideoDescriptionJa: string
  featuredVideoDescriptionZhCn: string
  featuredVideoCtaLabelJa: string
  featuredVideoCtaLabelZhCn: string
  featuredVideoCtaHref: string
  finalCtaKickerJa: string
  finalCtaKickerZhCn: string
  finalCtaTitleJa: string
  finalCtaTitleZhCn: string
  finalCtaDescriptionJa: string
  finalCtaDescriptionZhCn: string
  finalPrimaryCtaLabelJa: string
  finalPrimaryCtaLabelZhCn: string
  finalPrimaryCtaHref: string
  finalSecondaryCtaLabelJa: string
  finalSecondaryCtaLabelZhCn: string
  finalSecondaryCtaHref: string
  featuredNewsMode: string
  activeConceptId: string
  featuredBoxId: string
  featuredVideoId: string
  featuredNewsIds: string[]
  recommendedBoxIds: string[]
}

function TextInput({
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

function CheckboxList({
  title,
  options,
  value,
  onChange,
}: {
  title: string
  options: OptionItem[]
  value: string[]
  onChange: (next: string[]) => void
}) {
  return (
    <section className="space-y-3 rounded-[1.5rem] border border-line bg-white/80 p-5">
      <h3 className="text-lg font-semibold text-stone-950">{title}</h3>
      <div className="grid gap-3 md:grid-cols-2">
        {options.map((option) => {
          const checked = value.includes(option.id)

          return (
            <label key={option.id} className="flex items-start gap-3 rounded-xl border border-line bg-stone-50 px-4 py-3 text-sm text-stone-700">
              <input
                type="checkbox"
                checked={checked}
                onChange={(event) => {
                  if (event.target.checked) {
                    onChange([...value, option.id])
                    return
                  }

                  onChange(value.filter((item) => item !== option.id))
                }}
              />
              <span>{option.label}</span>
            </label>
          )
        })}
      </div>
    </section>
  )
}

export function OpsHomeSettingsEditor({
  initialValue,
  options,
}: {
  initialValue: HomeSettingsValue
  options: {
    concepts: OptionItem[]
    boxes: OptionItem[]
    videos: OptionItem[]
    news: OptionItem[]
  }
}) {
  const router = useRouter()
  const [form, setForm] = useState(initialValue)
  const [status, setStatus] = useState<{ tone: 'success' | 'error'; message: string } | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmitting(true)
    setStatus(null)

    try {
      const response = await fetch('/api/ops/content/home-settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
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
        message: 'ホーム設定を更新しました。',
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

  return (
    <section className="soft-panel space-y-6">
      <div className="space-y-2">
        <p className="eyebrow">Home Settings</p>
        <h2 className="text-2xl font-semibold text-stone-950">ホームの主役コンテンツを管理します。</h2>
        <p className="text-sm leading-7 text-stone-600">公開表示は日本語を基準とし、zh-CN の内部テスト用データはこの画面では編集しません。</p>
      </div>

      <form className="space-y-6" onSubmit={handleSubmit}>
        <section className="space-y-4 rounded-[1.5rem] border border-line bg-white/80 p-5">
          <h3 className="text-lg font-semibold text-stone-950">Hero</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <TextInput label="キッカー" value={form.heroKickerJa} onChange={(value) => setForm((current) => ({ ...current, heroKickerJa: value }))} />
            <TextInput label="タイトル" value={form.heroTitleJa} onChange={(value) => setForm((current) => ({ ...current, heroTitleJa: value }))} />
            <TextInput label="説明" value={form.heroDescriptionJa} onChange={(value) => setForm((current) => ({ ...current, heroDescriptionJa: value }))} textarea />
            <TextInput label="主 CTA" value={form.heroPrimaryCtaLabelJa} onChange={(value) => setForm((current) => ({ ...current, heroPrimaryCtaLabelJa: value }))} />
            <TextInput label="主 CTA リンク" value={form.heroPrimaryCtaHref} onChange={(value) => setForm((current) => ({ ...current, heroPrimaryCtaHref: value }))} />
            <TextInput label="副 CTA" value={form.heroSecondaryCtaLabelJa} onChange={(value) => setForm((current) => ({ ...current, heroSecondaryCtaLabelJa: value }))} />
            <TextInput label="副 CTA リンク" value={form.heroSecondaryCtaHref} onChange={(value) => setForm((current) => ({ ...current, heroSecondaryCtaHref: value }))} />
            <TextInput label="注意書き" value={form.heroNoticeJa} onChange={(value) => setForm((current) => ({ ...current, heroNoticeJa: value }))} />
            <TextInput label="指標 1 の値" value={form.heroStat1ValueJa} onChange={(value) => setForm((current) => ({ ...current, heroStat1ValueJa: value }))} />
            <TextInput label="指標 1 のラベル" value={form.heroStat1LabelJa} onChange={(value) => setForm((current) => ({ ...current, heroStat1LabelJa: value }))} />
            <TextInput label="指標 2 の値" value={form.heroStat2ValueJa} onChange={(value) => setForm((current) => ({ ...current, heroStat2ValueJa: value }))} />
            <TextInput label="指標 2 のラベル" value={form.heroStat2LabelJa} onChange={(value) => setForm((current) => ({ ...current, heroStat2LabelJa: value }))} />
            <TextInput label="指標 3 の値" value={form.heroStat3ValueJa} onChange={(value) => setForm((current) => ({ ...current, heroStat3ValueJa: value }))} />
            <TextInput label="指標 3 のラベル" value={form.heroStat3LabelJa} onChange={(value) => setForm((current) => ({ ...current, heroStat3LabelJa: value }))} />
          </div>
        </section>

        <section className="space-y-4 rounded-[1.5rem] border border-line bg-white/80 p-5">
          <h3 className="text-lg font-semibold text-stone-950">主役コンテンツ選択</h3>
          <div className="grid gap-4 md:grid-cols-3">
            <label className="space-y-2 text-sm text-stone-700">
              <span>コンセプト</span>
              <select className="field-shell" value={form.activeConceptId} onChange={(event) => setForm((current) => ({ ...current, activeConceptId: event.target.value }))}>
                <option value="">未選択</option>
                {options.concepts.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-2 text-sm text-stone-700">
              <span>主役ボックス</span>
              <select className="field-shell" value={form.featuredBoxId} onChange={(event) => setForm((current) => ({ ...current, featuredBoxId: event.target.value }))}>
                <option value="">未選択</option>
                {options.boxes.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-2 text-sm text-stone-700">
              <span>注目動画</span>
              <select className="field-shell" value={form.featuredVideoId} onChange={(event) => setForm((current) => ({ ...current, featuredVideoId: event.target.value }))}>
                <option value="">未選択</option>
                {options.videos.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </section>

        <section className="space-y-4 rounded-[1.5rem] border border-line bg-white/80 p-5">
          <h3 className="text-lg font-semibold text-stone-950">動画導線</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <TextInput label="キッカー" value={form.featuredVideoKickerJa} onChange={(value) => setForm((current) => ({ ...current, featuredVideoKickerJa: value }))} />
            <TextInput label="タイトル" value={form.featuredVideoTitleJa} onChange={(value) => setForm((current) => ({ ...current, featuredVideoTitleJa: value }))} />
            <TextInput label="説明" value={form.featuredVideoDescriptionJa} onChange={(value) => setForm((current) => ({ ...current, featuredVideoDescriptionJa: value }))} textarea />
            <TextInput label="CTA" value={form.featuredVideoCtaLabelJa} onChange={(value) => setForm((current) => ({ ...current, featuredVideoCtaLabelJa: value }))} />
            <TextInput label="CTA リンク" value={form.featuredVideoCtaHref} onChange={(value) => setForm((current) => ({ ...current, featuredVideoCtaHref: value }))} />
          </div>
        </section>

        <section className="space-y-4 rounded-[1.5rem] border border-line bg-white/80 p-5">
          <h3 className="text-lg font-semibold text-stone-950">ホーム末尾 CTA</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <TextInput label="キッカー" value={form.finalCtaKickerJa} onChange={(value) => setForm((current) => ({ ...current, finalCtaKickerJa: value }))} />
            <TextInput label="タイトル" value={form.finalCtaTitleJa} onChange={(value) => setForm((current) => ({ ...current, finalCtaTitleJa: value }))} />
            <TextInput label="説明" value={form.finalCtaDescriptionJa} onChange={(value) => setForm((current) => ({ ...current, finalCtaDescriptionJa: value }))} textarea />
            <TextInput label="主 CTA" value={form.finalPrimaryCtaLabelJa} onChange={(value) => setForm((current) => ({ ...current, finalPrimaryCtaLabelJa: value }))} />
            <TextInput label="主 CTA リンク" value={form.finalPrimaryCtaHref} onChange={(value) => setForm((current) => ({ ...current, finalPrimaryCtaHref: value }))} />
            <TextInput label="副 CTA" value={form.finalSecondaryCtaLabelJa} onChange={(value) => setForm((current) => ({ ...current, finalSecondaryCtaLabelJa: value }))} />
            <TextInput label="副 CTA リンク" value={form.finalSecondaryCtaHref} onChange={(value) => setForm((current) => ({ ...current, finalSecondaryCtaHref: value }))} />
          </div>
        </section>

        <section className="space-y-4 rounded-[1.5rem] border border-line bg-white/80 p-5">
          <h3 className="text-lg font-semibold text-stone-950">ニュース制御</h3>
          <label className="space-y-2 text-sm text-stone-700">
            <span>ニュース表示方式</span>
            <select className="field-shell" value={form.featuredNewsMode} onChange={(event) => setForm((current) => ({ ...current, featuredNewsMode: event.target.value }))}>
              {featuredNewsModeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </section>

        <CheckboxList title="ホーム手動ニュース" options={options.news} value={form.featuredNewsIds} onChange={(value) => setForm((current) => ({ ...current, featuredNewsIds: value }))} />
        <CheckboxList title="おすすめボックス" options={options.boxes} value={form.recommendedBoxIds} onChange={(value) => setForm((current) => ({ ...current, recommendedBoxIds: value }))} />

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
            {isSubmitting ? '保存中...' : '保存する'}
          </button>
        </div>
      </form>
    </section>
  )
}
