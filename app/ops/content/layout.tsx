import type { ReactNode } from 'react'
import { redirect } from 'next/navigation'
import { OpsContentShell } from '@/components/ops-content-shell'
import { hasOpsSession } from '@/lib/server/ops-auth'

export const dynamic = 'force-dynamic'

export default async function OpsContentLayout({ children }: { children: ReactNode }) {
  if (!(await hasOpsSession())) {
    redirect('/ops/login')
  }

  return (
    <OpsContentShell title="Content Management" description="首頁、ギフトボックス、動画、レシピカードなど、前台表示を支える CMS データをここで管理します。">
      {children}
    </OpsContentShell>
  )
}
