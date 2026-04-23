import type { ReactNode } from 'react'
import { OpsContentNav } from '@/components/ops-content-nav'

export function OpsContentShell({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: ReactNode
}) {
  return (
    <div className="section-space">
      <div className="container-page grid gap-8 lg:grid-cols-[18rem_minmax(0,1fr)]">
        <aside className="space-y-4">
          <div className="soft-panel space-y-3">
            <p className="eyebrow">Operations CMS</p>
            <h1 className="text-2xl font-semibold text-stone-950">{title}</h1>
            {description ? <p className="text-sm leading-7 text-stone-600">{description}</p> : null}
          </div>
          <OpsContentNav />
        </aside>
        <div className="space-y-6">{children}</div>
      </div>
    </div>
  )
}
