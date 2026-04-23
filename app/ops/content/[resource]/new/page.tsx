import { notFound } from 'next/navigation'
import { OpsBoxEditor } from '@/components/ops-box-editor'
import { OpsSimpleEditor } from '@/components/ops-simple-editor'
import { simpleResourceFields } from '@/lib/cms/admin-forms'
import { getBoxInitialValue, getSimpleResourceInitialValue } from '@/lib/cms/admin-initial-values'
import { getCmsReferenceOptions, isCmsResourceKey, type CmsResourceKey } from '@/lib/server/cms-admin'

const resourceMeta: Record<CmsResourceKey, { label: string; singularLabel: string }> = {
  news: { label: 'お知らせ', singularLabel: 'お知らせ' },
  concepts: { label: 'コンセプト', singularLabel: 'コンセプト' },
  boxes: { label: 'ギフトボックス', singularLabel: 'ギフトボックス' },
  sakes: { label: '日本酒', singularLabel: '日本酒' },
  recipes: { label: 'レシピカード', singularLabel: 'レシピカード' },
  videos: { label: '動画', singularLabel: '動画' },
  'service-page': { label: 'サービスページ', singularLabel: 'サービスページ' },
  'experience-page': { label: '体験ページ', singularLabel: '体験ページ' },
  'video-page-settings': { label: '動画ページ設定', singularLabel: '動画ページ設定' },
  faq: { label: 'FAQ項目', singularLabel: 'FAQ項目' },
  'faq-page': { label: 'FAQページ', singularLabel: 'FAQページ' },
}

export default async function OpsContentCreatePage({ params }: { params: Promise<{ resource: string }> }) {
  const { resource } = await params

  if (!isCmsResourceKey(resource)) {
    notFound()
  }

  if (resource === 'boxes') {
    const options = await getCmsReferenceOptions()
    return <OpsBoxEditor initialValue={getBoxInitialValue()} submitMethod="POST" submitUrl="/api/ops/content/boxes" backHref="/ops/content/boxes" options={options} />
  }

  const options = resource === 'recipes' || resource === 'video-page-settings' ? await getCmsReferenceOptions() : null
  const meta = resourceMeta[resource]
  const initialValue = getSimpleResourceInitialValue(resource)

  return (
    <OpsSimpleEditor
      resource={meta.label}
      title={`${meta.singularLabel}を作成`}
      fields={simpleResourceFields[resource]}
      initialValue={initialValue}
      submitMethod="POST"
      submitUrl={`/api/ops/content/${resource}`}
      backHref={`/ops/content/${resource}`}
      fieldOptions={
        options
          ? {
              primaryVideoId: [{ label: '未選択', value: '' }, ...options.videos.map((item) => ({ label: item.label, value: item.id }))],
              featuredVideoId: [{ label: '未選択', value: '' }, ...options.videos.map((item) => ({ label: item.label, value: item.id }))],
            }
          : undefined
      }
    />
  )
}
