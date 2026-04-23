'use client'

type FormStatusProps = {
  tone: 'success' | 'error' | 'info'
  message: string
}

const toneClassName = {
  success: 'border-emerald-200 bg-emerald-50 text-emerald-900',
  error: 'border-rose-200 bg-rose-50 text-rose-900',
  info: 'border-amber-200 bg-amber-50 text-amber-900',
} as const

export function FormStatus({ tone, message }: FormStatusProps) {
  return (
    <div className={`rounded border px-4 py-3 text-sm leading-7 ${toneClassName[tone]}`}>
      {message}
    </div>
  )
}
