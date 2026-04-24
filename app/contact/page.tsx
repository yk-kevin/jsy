'use client'

import Link from 'next/link'
import Image from 'next/image'
import { FormEvent, useState } from 'react'
import { FormStatus } from '@/components/form-status'
import { useLocale } from '@/components/locale-provider'

type LocaleCopy = {
  kicker: string
  title: string
  description: string
  formTitle: string
  formDescription: string
  fields: {
    name: string
    email: string
    company: string
    phone: string
    category: string
    message: string
  }
  placeholders: {
    name: string
    email: string
    company: string
    phone: string
    message: string
  }
  categories: Array<{ value: string; label: string }>
  submitIdle: string
  submitPending: string
  successMessage: string
  errorMessage: string
  guidanceTitle: string
  guidance: string[]
  newsletterTitle: string
  newsletterDescription: string
  newsletterEmailLabel: string
  newsletterConsent: string
  newsletterSubmitIdle: string
  newsletterSubmitPending: string
  newsletterSuccess: string
  newsletterError: string
  faqCta: string
  registerCta: string
  inquiryCategoriesLabel: string
}

type ApiErrorShape = {
  error?: {
    fieldErrors?: Record<string, string[] | undefined>
    formErrors?: string[]
  }
  message?: string
}

const contactCopy: Record<'ja' | 'zh-CN', LocaleCopy> = {
  ja: {
    kicker: 'お問い合わせ',
    title: 'サービス内容、法人ギフト、取材・提携のご相談を承ります。',
    description:
      '定期便の内容確認から、法人向けギフト、酒蔵・地域事業者との連携、メディア取材まで、初期相談の窓口としてご利用いただけます。',
    formTitle: 'お問い合わせフォーム',
    formDescription:
      '送信後は受付完了メッセージを表示します。運用時は問い合わせ種別ごとに確認しやすい形で保存されます。',
    fields: {
      name: 'お名前',
      email: 'メールアドレス',
      company: '会社名',
      phone: '電話番号',
      category: 'お問い合わせ種別',
      message: 'お問い合わせ内容',
    },
    placeholders: {
      name: '山田 花子',
      email: 'sample@example.com',
      company: '株式会社〇〇',
      phone: '090-1234-5678',
      message: 'サービス内容、法人ギフト、動画導線など、ご相談したい内容をご記入ください。',
    },
    categories: [
      { value: 'service', label: 'サービスについて' },
      { value: 'corporate', label: '法人ギフト・福利厚生について' },
      { value: 'media', label: 'メディア取材について' },
      { value: 'partnership', label: '提携・協業について' },
      { value: 'other', label: 'その他' },
    ],
    submitIdle: 'お問い合わせを送信する',
    submitPending: '送信中です...',
    successMessage: 'お問い合わせを受け付けました。通常2営業日以内を目安にご連絡いたします。',
    errorMessage: 'お問い合わせの送信に失敗しました。時間をおいてもう一度お試しください。',
    guidanceTitle: 'この導線で伝えたいこと',
    guidance: [
      '返信目安を明示し、初回接触の不安を減らします。',
      '法人・個人・取材などの相談種別を先に分け、案内しやすくします。',
      'FAQと会員登録への回遊導線を同じページに置きます。',
    ],
    newsletterTitle: 'メールマガジン登録',
    newsletterDescription:
      '次回テーマや公開動画のお知らせを受け取れます。第一版では確認メールを経由する double opt-in 方式を前提にしています。',
    newsletterEmailLabel: 'メールマガジン登録用メールアドレス',
    newsletterConsent: 'メールマガジン配信と利用規約に同意します。',
    newsletterSubmitIdle: 'メールマガジンに登録する',
    newsletterSubmitPending: '登録処理中です...',
    newsletterSuccess: '登録を受け付けました。確認メールの案内に従って登録を完了してください。',
    newsletterError: 'メールマガジン登録に失敗しました。入力内容をご確認ください。',
    faqCta: 'FAQを見る',
    registerCta: '会員登録ページへ',
    inquiryCategoriesLabel: 'ご相談内容に近い種別をお選びください。',
  },
  'zh-CN': {
    kicker: 'お問い合わせ',
    title: 'サービス内容、法人ギフト、取材・提携のご相談を承ります。',
    description:
      '定期便の内容確認から、法人向けギフト、酒蔵・地域事業者との連携、メディア取材まで、初期相談の窓口としてご利用いただけます。',
    formTitle: 'お問い合わせフォーム',
    formDescription:
      '送信後は受付完了メッセージを表示します。運用時は問い合わせ種別ごとに確認しやすい形で保存されます。',
    fields: {
      name: 'お名前',
      email: 'メールアドレス',
      company: '会社名',
      phone: '電話番号',
      category: 'お問い合わせ種別',
      message: 'お問い合わせ内容',
    },
    placeholders: {
      name: '山田 花子',
      email: 'sample@example.com',
      company: '株式会社〇〇',
      phone: '090-1234-5678',
      message: 'サービス内容、法人ギフト、動画導線など、ご相談したい内容をご記入ください。',
    },
    categories: [
      { value: 'service', label: 'サービスについて' },
      { value: 'corporate', label: '法人ギフト・福利厚生について' },
      { value: 'media', label: 'メディア取材について' },
      { value: 'partnership', label: '提携・協業について' },
      { value: 'other', label: 'その他' },
    ],
    submitIdle: 'お問い合わせを送信する',
    submitPending: '送信中です...',
    successMessage: 'お問い合わせを受け付けました。通常2営業日以内を目安にご連絡いたします。',
    errorMessage: 'お問い合わせの送信に失敗しました。時間をおいてもう一度お試しください。',
    guidanceTitle: 'この導線で伝えたいこと',
    guidance: [
      '返信目安を明示し、初回接触の不安を減らします。',
      '法人・個人・取材などの相談種別を先に分け、案内しやすくします。',
      'FAQと会員登録への回遊導線を同じページに置きます。',
    ],
    newsletterTitle: 'メールマガジン登録',
    newsletterDescription:
      '次回テーマや公開動画のお知らせを受け取れます。第一版では確認メールを経由する double opt-in 方式を前提にしています。',
    newsletterEmailLabel: 'メールマガジン登録用メールアドレス',
    newsletterConsent: 'メールマガジン配信と利用規約に同意します。',
    newsletterSubmitIdle: 'メールマガジンに登録する',
    newsletterSubmitPending: '登録処理中です...',
    newsletterSuccess: '登録を受け付けました。確認メールの案内に従って登録を完了してください。',
    newsletterError: 'メールマガジン登録に失敗しました。入力内容をご確認ください。',
    faqCta: 'FAQを見る',
    registerCta: '会員登録ページへ',
    inquiryCategoriesLabel: 'ご相談内容に近い種別をお選びください。',
  },
}

function getFieldErrorMessage(payload: ApiErrorShape, fallback: string) {
  const formError = payload.error?.formErrors?.[0]

  if (formError) {
    return formError
  }

  const fieldErrors = payload.error?.fieldErrors

  if (fieldErrors) {
    const firstFieldMessage = Object.values(fieldErrors).find((messages) => messages && messages.length > 0)?.[0]

    if (firstFieldMessage) {
      return firstFieldMessage
    }
  }

  return payload.message ?? fallback
}

export default function ContactPage() {
  const { locale } = useLocale()
  const copy = contactCopy[locale]
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    category: copy.categories[0]?.value ?? 'service',
    message: '',
  })
  const [newsletterForm, setNewsletterForm] = useState({
    email: '',
    consent: false,
  })
  const [contactStatus, setContactStatus] = useState<{ tone: 'success' | 'error'; message: string } | null>(null)
  const [newsletterStatus, setNewsletterStatus] = useState<{ tone: 'success' | 'error'; message: string } | null>(null)
  const [isSubmittingContact, setIsSubmittingContact] = useState(false)
  const [isSubmittingNewsletter, setIsSubmittingNewsletter] = useState(false)

  async function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmittingContact(true)
    setContactStatus(null)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(contactForm),
      })

      const payload = (await response.json().catch(() => ({}))) as ApiErrorShape & { ok?: boolean }

      if (!response.ok || !payload.ok) {
        setContactStatus({
          tone: 'error',
          message: getFieldErrorMessage(payload, copy.errorMessage),
        })
        return
      }

      setContactStatus({
        tone: 'success',
        message: payload.message ?? copy.successMessage,
      })
      setContactForm({
        name: '',
        email: '',
        company: '',
        phone: '',
        category: copy.categories[0]?.value ?? 'service',
        message: '',
      })
    } catch {
      setContactStatus({
        tone: 'error',
        message: copy.errorMessage,
      })
    } finally {
      setIsSubmittingContact(false)
    }
  }

  async function handleNewsletterSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmittingNewsletter(true)
    setNewsletterStatus(null)

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: newsletterForm.email,
          consent: newsletterForm.consent,
          source: 'contact-page',
          sourcePage: '/contact',
          locale,
        }),
      })

      const payload = (await response.json().catch(() => ({}))) as ApiErrorShape & { ok?: boolean }

      if (!response.ok || !payload.ok) {
        setNewsletterStatus({
          tone: 'error',
          message: getFieldErrorMessage(payload, copy.newsletterError),
        })
        return
      }

      setNewsletterStatus({
        tone: 'success',
        message: payload.message ?? copy.newsletterSuccess,
      })
      setNewsletterForm({
        email: '',
        consent: false,
      })
    } catch {
      setNewsletterStatus({
        tone: 'error',
        message: copy.newsletterError,
      })
    } finally {
      setIsSubmittingNewsletter(false)
    }
  }

  return (
    <div className="section-space">
      <div className="container-page space-y-12">
        <section className="max-w-3xl space-y-5">
          <p className="eyebrow">{copy.kicker}</p>
          <h1 className="section-title">{copy.title}</h1>
          <p className="section-copy">{copy.description}</p>
        </section>

        <section className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="soft-panel space-y-6">
            <div className="space-y-3">
              <h2 className="text-2xl font-semibold text-stone-950">{copy.formTitle}</h2>
              <p className="text-sm leading-7 text-stone-600">{copy.formDescription}</p>
              <p className="text-xs text-stone-500">{copy.inquiryCategoriesLabel}</p>
            </div>

            <form className="space-y-4" onSubmit={handleContactSubmit}>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="space-y-2 text-sm text-stone-700">
                  <span>{copy.fields.name}</span>
                  <input
                    required
                    className="field-shell"
                    value={contactForm.name}
                    placeholder={copy.placeholders.name}
                    onChange={(event) => setContactForm((current) => ({ ...current, name: event.target.value }))}
                  />
                </label>

                <label className="space-y-2 text-sm text-stone-700">
                  <span>{copy.fields.email}</span>
                  <input
                    required
                    type="email"
                    className="field-shell"
                    value={contactForm.email}
                    placeholder={copy.placeholders.email}
                    onChange={(event) => setContactForm((current) => ({ ...current, email: event.target.value }))}
                  />
                </label>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <label className="space-y-2 text-sm text-stone-700">
                  <span>{copy.fields.company}</span>
                  <input
                    className="field-shell"
                    value={contactForm.company}
                    placeholder={copy.placeholders.company}
                    onChange={(event) => setContactForm((current) => ({ ...current, company: event.target.value }))}
                  />
                </label>

                <label className="space-y-2 text-sm text-stone-700">
                  <span>{copy.fields.phone}</span>
                  <input
                    type="tel"
                    className="field-shell"
                    value={contactForm.phone}
                    placeholder={copy.placeholders.phone}
                    onChange={(event) => setContactForm((current) => ({ ...current, phone: event.target.value }))}
                  />
                </label>
              </div>

              <label className="space-y-2 text-sm text-stone-700">
                <span>{copy.fields.category}</span>
                <select
                  className="field-shell"
                  value={contactForm.category}
                  onChange={(event) => setContactForm((current) => ({ ...current, category: event.target.value }))}
                >
                  {copy.categories.map((category) => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-2 text-sm text-stone-700">
                <span>{copy.fields.message}</span>
                <textarea
                  required
                  rows={6}
                  className="field-shell resize-none"
                  value={contactForm.message}
                  placeholder={copy.placeholders.message}
                  onChange={(event) => setContactForm((current) => ({ ...current, message: event.target.value }))}
                />
              </label>

              {contactStatus ? <FormStatus tone={contactStatus.tone} message={contactStatus.message} /> : null}

              <button type="submit" disabled={isSubmittingContact} className="cta-primary w-full disabled:cursor-wait disabled:opacity-70">
                {isSubmittingContact ? copy.submitPending : copy.submitIdle}
              </button>
            </form>
          </div>

          <div className="space-y-6">
            <div className="conversion-photo-card">
              <Image
                src="/assets/home/cta/member-cta-background.webp"
                alt="日本酒と郷土料理を囲む落ち着いた食卓"
                fill
                sizes="(min-width: 1024px) 44vw, 100vw"
                className="conversion-photo-image"
              />
              <div className="conversion-photo-copy">
                <span>相談から体験設計へ</span>
                <strong>法人ギフト、取材、地域連携まで一つの窓口で承ります。</strong>
              </div>
            </div>

            <div className="surface-card space-y-4">
              <h2 className="text-2xl font-semibold text-stone-950">{copy.guidanceTitle}</h2>
              <div className="space-y-3">
                {copy.guidance.map((item) => (
                  <div key={item} className="pill">
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="soft-panel space-y-4">
              <h2 className="text-2xl font-semibold text-stone-950">{copy.newsletterTitle}</h2>
              <p className="text-sm leading-7 text-stone-700">{copy.newsletterDescription}</p>

              <form className="space-y-4" onSubmit={handleNewsletterSubmit}>
                <label className="space-y-2 text-sm text-stone-700">
                  <span>{copy.newsletterEmailLabel}</span>
                  <input
                    required
                    type="email"
                    className="field-shell"
                    value={newsletterForm.email}
                    placeholder={copy.placeholders.email}
                    onChange={(event) => setNewsletterForm((current) => ({ ...current, email: event.target.value }))}
                  />
                </label>

                <label className="flex items-start gap-3 rounded-2xl border border-line bg-white/70 px-4 py-3 text-sm leading-7 text-stone-700">
                  <input
                    checked={newsletterForm.consent}
                    required
                    type="checkbox"
                    className="mt-1 h-4 w-4 rounded border-stone-400"
                    onChange={(event) =>
                      setNewsletterForm((current) => ({
                        ...current,
                        consent: event.target.checked,
                      }))
                    }
                  />
                  <span>{copy.newsletterConsent}</span>
                </label>

                {newsletterStatus ? <FormStatus tone={newsletterStatus.tone} message={newsletterStatus.message} /> : null}

                <button
                  type="submit"
                  disabled={isSubmittingNewsletter}
                  className="cta-secondary w-full disabled:cursor-wait disabled:opacity-70"
                >
                  {isSubmittingNewsletter ? copy.newsletterSubmitPending : copy.newsletterSubmitIdle}
                </button>
              </form>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/faq" className="cta-secondary">
                  {copy.faqCta}
                </Link>
                <Link href="/register" className="cta-primary">
                  {copy.registerCta}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
