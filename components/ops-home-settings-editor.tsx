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
        <h2 className="text-2xl font-semibold text-stone-950">首頁の主役コンテンツを管理します。</h2>
      </div>

      <form className="space-y-6" onSubmit={handleSubmit}>
        <section className="space-y-4 rounded-[1.5rem] border border-line bg-white/80 p-5">
          <h3 className="text-lg font-semibold text-stone-950">Hero</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <TextInput label="Kicker（ja）" value={form.heroKickerJa} onChange={(value) => setForm((current) => ({ ...current, heroKickerJa: value }))} />
            <TextInput label="Kicker（zh-CN）" value={form.heroKickerZhCn} onChange={(value) => setForm((current) => ({ ...current, heroKickerZhCn: value }))} />
            <TextInput label="Title（ja）" value={form.heroTitleJa} onChange={(value) => setForm((current) => ({ ...current, heroTitleJa: value }))} />
            <TextInput label="Title（zh-CN）" value={form.heroTitleZhCn} onChange={(value) => setForm((current) => ({ ...current, heroTitleZhCn: value }))} />
            <TextInput label="Description（ja）" value={form.heroDescriptionJa} onChange={(value) => setForm((current) => ({ ...current, heroDescriptionJa: value }))} textarea />
            <TextInput label="Description（zh-CN）" value={form.heroDescriptionZhCn} onChange={(value) => setForm((current) => ({ ...current, heroDescriptionZhCn: value }))} textarea />
            <TextInput label="Primary CTA（ja）" value={form.heroPrimaryCtaLabelJa} onChange={(value) => setForm((current) => ({ ...current, heroPrimaryCtaLabelJa: value }))} />
            <TextInput label="Primary CTA（zh-CN）" value={form.heroPrimaryCtaLabelZhCn} onChange={(value) => setForm((current) => ({ ...current, heroPrimaryCtaLabelZhCn: value }))} />
            <TextInput label="Primary CTA Link" value={form.heroPrimaryCtaHref} onChange={(value) => setForm((current) => ({ ...current, heroPrimaryCtaHref: value }))} />
            <TextInput label="Secondary CTA（ja）" value={form.heroSecondaryCtaLabelJa} onChange={(value) => setForm((current) => ({ ...current, heroSecondaryCtaLabelJa: value }))} />
            <TextInput label="Secondary CTA（zh-CN）" value={form.heroSecondaryCtaLabelZhCn} onChange={(value) => setForm((current) => ({ ...current, heroSecondaryCtaLabelZhCn: value }))} />
            <TextInput label="Secondary CTA Link" value={form.heroSecondaryCtaHref} onChange={(value) => setForm((current) => ({ ...current, heroSecondaryCtaHref: value }))} />
            <TextInput label="Notice（ja）" value={form.heroNoticeJa} onChange={(value) => setForm((current) => ({ ...current, heroNoticeJa: value }))} />
            <TextInput label="Notice（zh-CN）" value={form.heroNoticeZhCn} onChange={(value) => setForm((current) => ({ ...current, heroNoticeZhCn: value }))} />
            <TextInput label="Stat1 Value（ja）" value={form.heroStat1ValueJa} onChange={(value) => setForm((current) => ({ ...current, heroStat1ValueJa: value }))} />
            <TextInput label="Stat1 Value（zh-CN）" value={form.heroStat1ValueZhCn} onChange={(value) => setForm((current) => ({ ...current, heroStat1ValueZhCn: value }))} />
            <TextInput label="Stat1 Label（ja）" value={form.heroStat1LabelJa} onChange={(value) => setForm((current) => ({ ...current, heroStat1LabelJa: value }))} />
            <TextInput label="Stat1 Label（zh-CN）" value={form.heroStat1LabelZhCn} onChange={(value) => setForm((current) => ({ ...current, heroStat1LabelZhCn: value }))} />
            <TextInput label="Stat2 Value（ja）" value={form.heroStat2ValueJa} onChange={(value) => setForm((current) => ({ ...current, heroStat2ValueJa: value }))} />
            <TextInput label="Stat2 Value（zh-CN）" value={form.heroStat2ValueZhCn} onChange={(value) => setForm((current) => ({ ...current, heroStat2ValueZhCn: value }))} />
            <TextInput label="Stat2 Label（ja）" value={form.heroStat2LabelJa} onChange={(value) => setForm((current) => ({ ...current, heroStat2LabelJa: value }))} />
            <TextInput label="Stat2 Label（zh-CN）" value={form.heroStat2LabelZhCn} onChange={(value) => setForm((current) => ({ ...current, heroStat2LabelZhCn: value }))} />
            <TextInput label="Stat3 Value（ja）" value={form.heroStat3ValueJa} onChange={(value) => setForm((current) => ({ ...current, heroStat3ValueJa: value }))} />
            <TextInput label="Stat3 Value（zh-CN）" value={form.heroStat3ValueZhCn} onChange={(value) => setForm((current) => ({ ...current, heroStat3ValueZhCn: value }))} />
            <TextInput label="Stat3 Label（ja）" value={form.heroStat3LabelJa} onChange={(value) => setForm((current) => ({ ...current, heroStat3LabelJa: value }))} />
            <TextInput label="Stat3 Label（zh-CN）" value={form.heroStat3LabelZhCn} onChange={(value) => setForm((current) => ({ ...current, heroStat3LabelZhCn: value }))} />
          </div>
        </section>

        <section className="space-y-4 rounded-[1.5rem] border border-line bg-white/80 p-5">
          <h3 className="text-lg font-semibold text-stone-950">主役コンテンツ選択</h3>
          <div className="grid gap-4 md:grid-cols-3">
            <label className="space-y-2 text-sm text-stone-700">
              <span>Concept</span>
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
              <span>Featured Box</span>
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
              <span>Featured Video</span>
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
          <h3 className="text-lg font-semibold text-stone-950">視頻導線</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <TextInput label="Kicker（ja）" value={form.featuredVideoKickerJa} onChange={(value) => setForm((current) => ({ ...current, featuredVideoKickerJa: value }))} />
            <TextInput label="Kicker（zh-CN）" value={form.featuredVideoKickerZhCn} onChange={(value) => setForm((current) => ({ ...current, featuredVideoKickerZhCn: value }))} />
            <TextInput label="Title（ja）" value={form.featuredVideoTitleJa} onChange={(value) => setForm((current) => ({ ...current, featuredVideoTitleJa: value }))} />
            <TextInput label="Title（zh-CN）" value={form.featuredVideoTitleZhCn} onChange={(value) => setForm((current) => ({ ...current, featuredVideoTitleZhCn: value }))} />
            <TextInput label="Description（ja）" value={form.featuredVideoDescriptionJa} onChange={(value) => setForm((current) => ({ ...current, featuredVideoDescriptionJa: value }))} textarea />
            <TextInput label="Description（zh-CN）" value={form.featuredVideoDescriptionZhCn} onChange={(value) => setForm((current) => ({ ...current, featuredVideoDescriptionZhCn: value }))} textarea />
            <TextInput label="CTA（ja）" value={form.featuredVideoCtaLabelJa} onChange={(value) => setForm((current) => ({ ...current, featuredVideoCtaLabelJa: value }))} />
            <TextInput label="CTA（zh-CN）" value={form.featuredVideoCtaLabelZhCn} onChange={(value) => setForm((current) => ({ ...current, featuredVideoCtaLabelZhCn: value }))} />
            <TextInput label="CTA Link" value={form.featuredVideoCtaHref} onChange={(value) => setForm((current) => ({ ...current, featuredVideoCtaHref: value }))} />
          </div>
        </section>

        <section className="space-y-4 rounded-[1.5rem] border border-line bg-white/80 p-5">
          <h3 className="text-lg font-semibold text-stone-950">首頁末尾 CTA</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <TextInput label="Kicker（ja）" value={form.finalCtaKickerJa} onChange={(value) => setForm((current) => ({ ...current, finalCtaKickerJa: value }))} />
            <TextInput label="Kicker（zh-CN）" value={form.finalCtaKickerZhCn} onChange={(value) => setForm((current) => ({ ...current, finalCtaKickerZhCn: value }))} />
            <TextInput label="Title（ja）" value={form.finalCtaTitleJa} onChange={(value) => setForm((current) => ({ ...current, finalCtaTitleJa: value }))} />
            <TextInput label="Title（zh-CN）" value={form.finalCtaTitleZhCn} onChange={(value) => setForm((current) => ({ ...current, finalCtaTitleZhCn: value }))} />
            <TextInput label="Description（ja）" value={form.finalCtaDescriptionJa} onChange={(value) => setForm((current) => ({ ...current, finalCtaDescriptionJa: value }))} textarea />
            <TextInput label="Description（zh-CN）" value={form.finalCtaDescriptionZhCn} onChange={(value) => setForm((current) => ({ ...current, finalCtaDescriptionZhCn: value }))} textarea />
            <TextInput label="Primary CTA（ja）" value={form.finalPrimaryCtaLabelJa} onChange={(value) => setForm((current) => ({ ...current, finalPrimaryCtaLabelJa: value }))} />
            <TextInput label="Primary CTA（zh-CN）" value={form.finalPrimaryCtaLabelZhCn} onChange={(value) => setForm((current) => ({ ...current, finalPrimaryCtaLabelZhCn: value }))} />
            <TextInput label="Primary CTA Link" value={form.finalPrimaryCtaHref} onChange={(value) => setForm((current) => ({ ...current, finalPrimaryCtaHref: value }))} />
            <TextInput label="Secondary CTA（ja）" value={form.finalSecondaryCtaLabelJa} onChange={(value) => setForm((current) => ({ ...current, finalSecondaryCtaLabelJa: value }))} />
            <TextInput label="Secondary CTA（zh-CN）" value={form.finalSecondaryCtaLabelZhCn} onChange={(value) => setForm((current) => ({ ...current, finalSecondaryCtaLabelZhCn: value }))} />
            <TextInput label="Secondary CTA Link" value={form.finalSecondaryCtaHref} onChange={(value) => setForm((current) => ({ ...current, finalSecondaryCtaHref: value }))} />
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

        <CheckboxList title="首頁手動ニュース" options={options.news} value={form.featuredNewsIds} onChange={(value) => setForm((current) => ({ ...current, featuredNewsIds: value }))} />
        <CheckboxList title="おすすめ礼盒" options={options.boxes} value={form.recommendedBoxIds} onChange={(value) => setForm((current) => ({ ...current, recommendedBoxIds: value }))} />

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
