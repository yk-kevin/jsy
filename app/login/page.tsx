'use client'

import Link from 'next/link'
import Image from 'next/image'
import { FormEvent, useState } from 'react'
import { writeAuthPreviewSession } from '@/components/auth-preview-session'
import { FormStatus } from '@/components/form-status'
import { useLocale } from '@/components/locale-provider'

type LoginCopy = {
  title: string
  description: string
  labels: {
    email: string
    password: string
  }
  placeholders: {
    email: string
    password: string
  }
  submitIdle: string
  submitPending: string
  successMessage: string
  errorMessage: string
  unavailableMessage: string
  registerCta: string
  mypageCta: string
}

type ApiErrorShape = {
  error?: {
    fieldErrors?: Record<string, string[] | undefined>
    formErrors?: string[]
  }
  message?: string
  user?: {
    email?: string
    name?: string
    nickname?: string
  }
}

const loginCopy: Record<'ja' | 'zh-CN', LoginCopy> = {
  ja: {
    title: 'ログイン',
    description:
      '登録済みのメールアドレスとパスワードでログインできます。第一版では、マイページへ進むための基本導線を整えています。',
    labels: {
      email: 'メールアドレス',
      password: 'パスワード',
    },
    placeholders: {
      email: 'sample@example.com',
      password: 'パスワードを入力してください',
    },
    submitIdle: 'ログインする',
    submitPending: 'ログイン中です...',
    successMessage: 'ログインしました。マイページへ進めます。',
    errorMessage: 'ログインに失敗しました。メールアドレスまたはパスワードをご確認ください。',
    unavailableMessage: 'ログインAPIに接続できませんでした。時間をおいてもう一度お試しください。',
    registerCta: '会員登録ページへ',
    mypageCta: 'マイページを見る',
  },
  'zh-CN': {
    title: 'ログイン',
    description:
      '登録済みのメールアドレスとパスワードでログインできます。第一版では、マイページへ進むための基本導線を整えています。',
    labels: {
      email: 'メールアドレス',
      password: 'パスワード',
    },
    placeholders: {
      email: 'sample@example.com',
      password: 'パスワードを入力してください',
    },
    submitIdle: 'ログインする',
    submitPending: 'ログイン中です...',
    successMessage: 'ログインしました。マイページへ進めます。',
    errorMessage: 'ログインに失敗しました。メールアドレスまたはパスワードをご確認ください。',
    unavailableMessage: 'ログインAPIに接続できませんでした。時間をおいてもう一度お試しください。',
    registerCta: '会員登録ページへ',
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

export default function LoginPage() {
  const { locale } = useLocale()
  const copy = loginCopy[locale]
  const [form, setForm] = useState({
    email: '',
    password: '',
  })
  const [status, setStatus] = useState<{ tone: 'success' | 'error' | 'info'; message: string } | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus(null)
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      })

      if (response.status === 404 || response.status === 405) {
        setStatus({
          tone: 'info',
          message: copy.unavailableMessage,
        })
        return
      }

      const payload = (await response.json().catch(() => ({}))) as ApiErrorShape & { ok?: boolean }

      if (!response.ok || !payload.ok) {
        setStatus({
          tone: 'error',
          message: getFieldErrorMessage(payload, copy.errorMessage),
        })
        return
      }

      writeAuthPreviewSession({
        email: payload.user?.email ?? form.email,
        name: payload.user?.name,
        nickname: payload.user?.nickname,
      })

      setStatus({
        tone: 'success',
        message: payload.message ?? copy.successMessage,
      })
      setForm({
        email: '',
        password: '',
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
      <div className="container-page max-w-3xl space-y-8">
        <section className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="space-y-5">
            <p className="eyebrow">ログイン</p>
            <h1 className="section-title">{copy.title}</h1>
            <p className="section-copy">{copy.description}</p>
          </div>

          <div className="conversion-photo-card conversion-photo-card-compact">
            <Image
              src="/assets/home/hero/hero-video-thumbnail.webp"
              alt="料理動画と日本酒ペアリングを楽しむイメージ"
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="conversion-photo-image"
            />
            <div className="conversion-photo-copy">
              <span>動画体験へ戻る</span>
              <strong>ログイン後は、将来の視聴履歴や会員向け案内に拡張できます。</strong>
            </div>
          </div>
        </section>

        <form className="soft-panel space-y-5" onSubmit={handleSubmit}>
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

          <label className="space-y-2 text-sm text-stone-700">
            <span>{copy.labels.password}</span>
            <input
              required
              type="password"
              className="field-shell"
              value={form.password}
              placeholder={copy.placeholders.password}
              onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
            />
          </label>

          {status ? <FormStatus tone={status.tone} message={status.message} /> : null}

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <button type="submit" disabled={isSubmitting} className="cta-primary disabled:cursor-wait disabled:opacity-70">
              {isSubmitting ? copy.submitPending : copy.submitIdle}
            </button>
            <Link href="/register" className="cta-secondary">
              {copy.registerCta}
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
