import { OpsHomeSettingsEditor } from '@/components/ops-home-settings-editor'
import { getHomeSettingsInitialValue } from '@/lib/cms/admin-initial-values'
import { getCmsReferenceOptions, getHomeSettingsRecord } from '@/lib/server/cms-admin'

export default async function OpsHomeSettingsPage() {
  const [item, options] = await Promise.all([getHomeSettingsRecord(), getCmsReferenceOptions()])
  const defaults = getHomeSettingsInitialValue()
  const serialized = item ? (JSON.parse(JSON.stringify(item)) as Record<string, unknown>) : null
  const initialValue = serialized
    ? {
        ...defaults,
        ...Object.fromEntries(Object.keys(defaults).map((key) => [key, serialized[key] ?? defaults[key as keyof typeof defaults]])),
        featuredNewsIds: item?.featuredNewsIds ?? [],
        recommendedBoxIds: item?.recommendedBoxIds ?? [],
      }
    : defaults

  return <OpsHomeSettingsEditor initialValue={initialValue} options={options} />
}
