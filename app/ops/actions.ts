'use server'

import { ContactSubmissionStatus } from '@prisma/client'
import { revalidatePath } from 'next/cache'
import { prisma } from '@/lib/prisma'
import { hasOpsSession } from '@/lib/server/ops-auth'

export async function updateContactStatus(formData: FormData) {
  if (!(await hasOpsSession())) {
    throw new Error('運営画面へのログインが必要です。')
  }

  const id = String(formData.get('id') || '')
  const status = String(formData.get('status') || '')

  if (!id || !Object.values(ContactSubmissionStatus).includes(status as ContactSubmissionStatus)) {
    throw new Error('更新内容を確認してください。')
  }

  const nextStatus = status as ContactSubmissionStatus
  const handledAt = nextStatus === ContactSubmissionStatus.RESPONDED || nextStatus === ContactSubmissionStatus.CLOSED ? new Date() : null

  await prisma.contactSubmission.update({
    where: {
      id,
    },
    data: {
      status: nextStatus,
      handledAt,
    },
  })

  revalidatePath('/ops')
}
