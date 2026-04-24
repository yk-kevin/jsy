'use client'

import Link from 'next/link'
import Image from 'next/image'
import { FormEvent, useState } from 'react'
import { writeAuthPreviewSession } from '@/components/auth-preview-session'
import { FormStatus } from '@/components/form-status'
import { useLocale } from '@/components/locale-provider'

type RegisterCopy = {
  title: string
  description: string
  benefits: string[]
  labels: {
    email: string
    password: string
    passwordConfirm: string
    name: string
    nickname: string
    phone: string
  }
  optionalLabel: string
  placeholders: {
    email: string
    password: string
    passwordConfirm: string
    name: string
    nickname: string
    phone: string
  }
  passwordHint: string
  submitIdle: string
  submitPending: string
  successMessage: string
  errorMessage: string
  mismatchMessage: string
  loginCta: string
  mypageCta: string
}

type ApiErrorShape = {
  error?: {
    fieldErrors?: Record<string, string[] | undefined>
    formErrors?: string[]
  }
  message?: string
}

const registerCopy: Record<'ja' | 'zh-CN', RegisterCopy> = {
  ja: {
    title: '会員登録',
    description:
      '第一版では公開サイトとあわせて会員基盤も立ち上げます。登録後はマイページに進み、今後の動画視聴履歴や会員向け案内へ拡張できる入口を用意します。',
    benefits: [
      '公開動画や今後の会員向けコンテンツへの接点を作れます。',
      '配送頻度やスキップ案内にあわせて、マイページへ自然に遷移できます。',
      'メールマガジンや次回テーマ告知と連動しやすい登録導線です。',
    ],
    labels: {
      email: 'メールアドレス',
      password: 'パスワード',
      passwordConfirm: 'パスワード確認',
      name: 'お名前',
      nickname: 'ニックネーム',
      phone: '電話番号',
    },
    optionalLabel: '任意',
    placeholders: {
      email: 'sample@example.com',
      password: '8文字以上で入力してください',
      passwordConfirm: '確認用にもう一度入力してください',
      name: '山田 花子',
      nickname: '花子',
      phone: '090-1234-5678',
    },
    passwordHint: 'パスワードは8文字以上を想定しています。',
    submitIdle: '会員登録する',
    submitPending: '登録中です...',
    successMessage: '会員登録を受け付けました。マイページへ進めます。',
    errorMessage: '会員登録に失敗しました。入力内容をご確認ください。',
    mismatchMessage: 'パスワード確認が一致していません。',
    loginCta: 'ログインページへ',
    mypageCta: 'マイページを見る',
  },
  'zh-CN': {
    title: '会員登録',
    description:
      '第一版では公開サイトとあわせて会員基盤も立ち上げます。登録後はマイページに進み、今後の動画視聴履歴や会員向け案内へ拡張できる入口を用意します。',
    benefits: [
      '公開動画や今後の会員向けコンテンツへの接点を作れます。',
      '配送頻度やスキップ案内にあわせて、マイページへ自然に遷移できます。',
      'メールマガジンや次回テーマ告知と連動しやすい登録導線です。',
    ],
    labels: {
      email: 'メールアドレス',
      password: 'パスワード',
      passwordConfirm: 'パスワード確認',
      name: 'お名前',
      nickname: 'ニックネーム',
      phone: '電話番号',
    },
    optionalLabel: '任意',
    placeholders: {
      email: 'sample@example.com',
      password: '8文字以上で入力してください',
      passwordConfirm: '確認用にもう一度入力してください',
      name: '山田 花子',
      nickname: '花子',
      phone: '090-1234-5678',
    },
    passwordHint: 'パスワードは8文字以上を想定しています。',
    submitIdle: '会員登録する',
    submitPending: '登録中です...',
    successMessage: '会員登録を受け付けました。マイページへ進めます。',
    errorMessage: '会員登録に失敗しました。入力内容をご確認ください。',
    mismatchMessage: 'パスワード確認が一致していません。',
    loginCta: 'ログインページへ',
    mypageCta: 'マイページを見る',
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

export default function RegisterPage() {
  const { locale } = useLocale()
  const copy = registerCopy[locale]
  const [form, setForm] = useState({
    email: '',
    password: '',
    passwordConfirm: '',
    name: '',
    nickname: '',
    phone: '',
  })
  const [status, setStatus] = useState<{ tone: 'success' | 'error'; message: string } | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus(null)

    if (form.password !== form.passwordConfirm) {
      setStatus({
        tone: 'error',
        message: copy.mismatchMessage,
      })
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: form.email,
          password: form.password,
          name: form.name || undefined,
          nickname: form.nickname || undefined,
          phone: form.phone || undefined,
        }),
      })

      const payload = (await response.json().catch(() => ({}))) as ApiErrorShape & {
        ok?: boolean
        user?: { email?: string; name?: string; nickname?: string }
      }

      if (!response.ok || !payload.ok) {
        setStatus({
          tone: 'error',
          message: getFieldErrorMessage(payload, copy.errorMessage),
        })
        return
      }

      writeAuthPreviewSession({
        email: payload.user?.email ?? form.email,
        name: payload.user?.name ?? (form.name || undefined),
        nickname: payload.user?.nickname ?? (form.nickname || undefined),
      })

      setStatus({
        tone: 'success',
        message: payload.message ?? copy.successMessage,
      })
      setForm({
        email: '',
        password: '',
        passwordConfirm: '',
        name: '',
        nickname: '',
        phone: '',
      })
    } catch {
      setStatus({
        tone: 'error',
        message: copy.errorMessage,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="section-space">
      <div className="container-page max-w-4xl space-y-8">
        <section className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="space-y-5">
            <p className="eyebrow">会員基盤</p>
            <h1 className="section-title">{copy.title}</h1>
            <p className="section-copy">{copy.description}</p>
          </div>

          <div className="conversion-photo-card conversion-photo-card-compact">
            <Image
              src="/assets/home/box/box-story-card.webp"
              alt="地域の物語を伝えるカードと日本酒のギフト体験"
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="conversion-photo-image"
            />
            <div className="conversion-photo-copy">
              <span>会員体験の土台</span>
              <strong>レシピ、動画、次回テーマ案内を受け取れる入口を整えます。</strong>
            </div>
          </div>
        </section>

        <div className="grid gap-4 md:grid-cols-3">
          {copy.benefits.map((benefit) => (
            <div key={benefit} className="surface-card">
              <p className="text-sm leading-7 text-stone-700">{benefit}</p>
            </div>
          ))}
        </div>

        <form className="soft-panel space-y-5" onSubmit={handleSubmit}>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-2 text-sm text-stone-700">
              <span>{copy.labels.email}</span>
              <input
                required
                type="email"
                className="field-shell"
                value={form.email}
                placeholder={copy.placeholders.email}
                onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
              />
            </label>

            <div className="space-y-4">
              <label className="space-y-2 text-sm text-stone-700">
                <span>{copy.labels.password}</span>
                <input
                  required
                  type="password"
                  minLength={8}
                  className="field-shell"
                  value={form.password}
                  placeholder={copy.placeholders.password}
                  onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
                />
              </label>
              <p className="text-xs text-stone-500">{copy.passwordHint}</p>
            </div>
          </div>

          <label className="space-y-2 text-sm text-stone-700">
            <span>{copy.labels.passwordConfirm}</span>
            <input
              required
              type="password"
              minLength={8}
              className="field-shell"
              value={form.passwordConfirm}
              placeholder={copy.placeholders.passwordConfirm}
              onChange={(event) => setForm((current) => ({ ...current, passwordConfirm: event.target.value }))}
            />
          </label>

          <div className="grid gap-4 md:grid-cols-3">
            <label className="space-y-2 text-sm text-stone-700">
              <span>
                {copy.labels.name}
                <span className="ml-2 text-xs text-stone-400">{copy.optionalLabel}</span>
              </span>
              <input
                className="field-shell"
                value={form.name}
                placeholder={copy.placeholders.name}
                onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
              />
            </label>

            <label className="space-y-2 text-sm text-stone-700">
              <span>
                {copy.labels.nickname}
                <span className="ml-2 text-xs text-stone-400">{copy.optionalLabel}</span>
              </span>
              <input
                className="field-shell"
                value={form.nickname}
                placeholder={copy.placeholders.nickname}
                onChange={(event) => setForm((current) => ({ ...current, nickname: event.target.value }))}
              />
            </label>

            <label className="space-y-2 text-sm text-stone-700">
              <span>
                {copy.labels.phone}
                <span className="ml-2 text-xs text-stone-400">{copy.optionalLabel}</span>
              </span>
              <input
                type="tel"
                className="field-shell"
                value={form.phone}
                placeholder={copy.placeholders.phone}
                onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
              />
            </label>
          </div>

          {status ? <FormStatus tone={status.tone} message={status.message} /> : null}

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <button type="submit" disabled={isSubmitting} className="cta-primary disabled:cursor-wait disabled:opacity-70">
              {isSubmitting ? copy.submitPending : copy.submitIdle}
            </button>
            <Link href="/login" className="cta-secondary">
              {copy.loginCta}
            </Link>
            {status?.tone === 'success' ? (
              <Link href="/mypage" className="rounded-full px-4 py-2 text-sm text-stone-700 transition hover:bg-white">
                {copy.mypageCta}
              </Link>
            ) : null}
          </div>
        </form>
      </div>
    </div>
  )
}
