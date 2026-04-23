'use client'

import { FormEvent, useState } from 'react'

export default function OpsLoginPage() {
  const [token, setToken] = useState('')
  const [status, setStatus] = useState<{ tone: 'error' | 'info'; message: string } | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmitting(true)
    setStatus(null)

    try {
      const response = await fetch('/api/ops/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          token,
        }),
      })
      const payload = (await response.json().catch(() => ({}))) as { message?: string }

      if (!response.ok) {
        setStatus({
          tone: 'error',
          message: payload.message ?? 'ログインできませんでした。',
        })
        return
      }

      window.location.href = '/ops'
    } catch {
      setStatus({
        tone: 'error',
        message: '通信に失敗しました。時間をおいて再度お試しください。',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="section-space">
      <div className="container-page max-w-xl">
        <section className="soft-panel space-y-6">
          <div className="space-y-3">
            <p className="eyebrow">Operations</p>
            <h1 className="section-title">運営画面ログイン</h1>
            <p className="section-copy">お問い合わせ、会員、メールマガジン登録状況を確認するための運営入口です。</p>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <label className="space-y-2 text-sm text-stone-700">
              <span>アクセストークン</span>
              <input
                required
                type="password"
                className="field-shell"
                value={token}
                placeholder="OPS_ACCESS_TOKEN"
                onChange={(event) => setToken(event.target.value)}
              />
            </label>

            {status ? (
              <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{status.message}</div>
            ) : null}

            <button type="submit" disabled={isSubmitting} className="cta-primary w-full disabled:cursor-wait disabled:opacity-70">
              {isSubmitting ? 'ログイン中です...' : 'ログインする'}
            </button>
          </form>
        </section>
      </div>
    </div>
  )
}
