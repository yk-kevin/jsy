import { ContentStatus, FeaturedNewsMode, ThumbnailMode, VideoVisibility } from '@prisma/client'
import { prisma } from '@/lib/prisma'
import { getYoutubeVideoId } from '@/lib/cms/helpers'
import { ensureCmsBootstrapData } from '@/lib/server/cms-bootstrap'

export type CmsResourceKey =
  | 'news'
  | 'concepts'
  | 'boxes'
  | 'sakes'
  | 'recipes'
  | 'videos'
  | 'service-page'
  | 'experience-page'
  | 'video-page-settings'
  | 'faq'
  | 'faq-page'

type CmsListQuery = {
  q?: string
  status?: ContentStatus | 'ALL'
}

type OptionItem = {
  id: string
  label: string
}

const cmsResourceKeys: CmsResourceKey[] = [
  'news',
  'concepts',
  'boxes',
  'sakes',
  'recipes',
  'videos',
  'service-page',
  'experience-page',
  'video-page-settings',
  'faq',
  'faq-page',
]

const singletonResources = new Set<CmsResourceKey>(['service-page', 'experience-page', 'video-page-settings', 'faq-page'])

export function isCmsResourceKey(value: string): value is CmsResourceKey {
  return cmsResourceKeys.includes(value as CmsResourceKey)
}

function nullableString(value: unknown) {
  if (typeof value !== 'string') {
    return null
  }

  const next = value.trim()
  return next.length > 0 ? next : null
}

function stringValue(value: unknown) {
  return typeof value === 'string' ? value.trim() : ''
}

function numberValue(value: unknown) {
  const next = Number(value)
  return Number.isFinite(next) ? next : 0
}

function booleanValue(value: unknown) {
  return Boolean(value)
}

function statusValue(value: unknown) {
  return Object.values(ContentStatus).includes(value as ContentStatus) ? (value as ContentStatus) : ContentStatus.DRAFT
}

function dateValue(value: unknown) {
  const text = stringValue(value)
  if (!text) {
    return null
  }

  const date = new Date(text)
  return Number.isNaN(date.getTime()) ? null : date
}

function isoDateValue(value: Date | string | null | undefined) {
  if (!value) {
    return ''
  }

  if (value instanceof Date) {
    return value.toISOString()
  }

  return value
}

function jsonValue(value: unknown) {
  if (Array.isArray(value) || (value && typeof value === 'object')) {
    return value
  }

  const text = stringValue(value)
  if (!text) {
    return []
  }

  try {
    return JSON.parse(text)
  } catch {
    throw new Error('JSON項目の形式を確認してください。')
  }
}

function jsonText(value: unknown) {
  if (typeof value === 'string') {
    return value
  }

  return JSON.stringify(value ?? [], null, 2)
}

function splitIds(value: unknown) {
  if (Array.isArray(value)) {
    return value.map((item) => stringValue(item)).filter(Boolean)
  }

  return stringValue(value)
    .split(/[\n,]/)
    .map((item) => item.trim())
    .filter(Boolean)
}

function listWhere(query: CmsListQuery, fields: string[]) {
  const where: Record<string, unknown> = {}

  if (query.status && query.status !== 'ALL') {
    where.status = query.status
  }

  const q = query.q?.trim()
  if (q) {
    where.OR = fields.map((field) => ({
      [field]: {
        contains: q,
      },
    }))
  }

  return where
}

function normalizeSimpleRecord(item: any) {
  return {
    ...item,
    publishedAt: isoDateValue(item.publishedAt),
    availableFrom: isoDateValue(item.availableFrom),
    availableTo: isoDateValue(item.availableTo),
    createdAt: isoDateValue(item.createdAt),
    updatedAt: isoDateValue(item.updatedAt),
  }
}

function normalizeBoxRecord(item: any) {
  const override = item.homeOverride ?? {}

  return {
    ...normalizeSimpleRecord(item),
    homeBadgeJa: override.homeBadgeJa ?? '',
    homeBadgeZhCn: override.homeBadgeZhCn ?? '',
    homeTitleJa: override.homeTitleJa ?? '',
    homeTitleZhCn: override.homeTitleZhCn ?? '',
    homeSubtitleJa: override.homeSubtitleJa ?? '',
    homeSubtitleZhCn: override.homeSubtitleZhCn ?? '',
    homeSummaryJa: override.homeSummaryJa ?? '',
    homeSummaryZhCn: override.homeSummaryZhCn ?? '',
    primaryCtaLabelJa: override.primaryCtaLabelJa ?? '',
    primaryCtaLabelZhCn: override.primaryCtaLabelZhCn ?? '',
    primaryCtaLink: override.primaryCtaLink ?? '',
    secondaryCtaLabelJa: override.secondaryCtaLabelJa ?? '',
    secondaryCtaLabelZhCn: override.secondaryCtaLabelZhCn ?? '',
    secondaryCtaLink: override.secondaryCtaLink ?? '',
    sakeLinks: (item.boxSakes ?? []).map((link: any) => ({ id: link.sakeId, sortOrder: link.sortOrder, isPrimary: link.isPrimary })),
    recipeLinks: (item.boxRecipes ?? []).map((link: any) => ({ id: link.recipeId, sortOrder: link.sortOrder })),
    videoLinks: (item.boxVideos ?? []).map((link: any) => ({ id: link.videoId, sortOrder: link.sortOrder, isPrimary: link.isPrimary })),
  }
}

function normalizeServicePage(item: any) {
  return {
    ...normalizeSimpleRecord(item),
    compositionItems: jsonText(item.compositionItems),
    flowSteps: jsonText(item.flowSteps),
    mechanismItems: jsonText(item.mechanismItems),
  }
}

function normalizeExperiencePage(item: any) {
  return {
    ...normalizeSimpleRecord(item),
    unboxingItems: jsonText(item.unboxingItems),
    recipeCardItems: jsonText(item.recipeCardItems),
    videoLinkItems: jsonText(item.videoLinkItems),
    pairingItems: jsonText(item.pairingItems),
    cultureItems: jsonText(item.cultureItems),
  }
}

function normalizeVideoPageSettings(item: any) {
  return {
    ...normalizeSimpleRecord(item),
    secondaryFeaturedVideoIds: (item.featuredItems ?? []).map((link: any) => link.videoId).join('\n'),
  }
}

async function getSingletonRecord(resource: CmsResourceKey) {
  if (resource === 'service-page') {
    const item = await prisma.servicePageContent.findFirst({ orderBy: { updatedAt: 'desc' } })
    return item ? normalizeServicePage(item) : null
  }

  if (resource === 'experience-page') {
    const item = await prisma.experiencePageContent.findFirst({ orderBy: { updatedAt: 'desc' } })
    return item ? normalizeExperiencePage(item) : null
  }

  if (resource === 'video-page-settings') {
    const item = await prisma.videoPageSettings.findFirst({
      include: { featuredItems: { orderBy: { sortOrder: 'asc' } } },
      orderBy: { updatedAt: 'desc' },
    })
    return item ? normalizeVideoPageSettings(item) : null
  }

  if (resource === 'faq-page') {
    const item = await prisma.faqPageContent.findFirst({ orderBy: { updatedAt: 'desc' } })
    return item ? normalizeSimpleRecord(item) : null
  }

  return null
}

export async function getCmsList(resource: CmsResourceKey, query: CmsListQuery = {}) {
  await ensureCmsBootstrapData()

  if (singletonResources.has(resource)) {
    const item = await getSingletonRecord(resource)
    return item ? [item] : []
  }

  const statusOrder = [{ sortOrder: 'asc' as const }, { updatedAt: 'desc' as const }]

  if (resource === 'news') {
    return prisma.news.findMany({ where: listWhere(query, ['titleJa', 'summaryJa', 'categoryJa']), orderBy: statusOrder }).then((items) => items.map(normalizeSimpleRecord))
  }

  if (resource === 'concepts') {
    return prisma.concept.findMany({ where: listWhere(query, ['internalName', 'titleJa', 'subtitleJa']), orderBy: { updatedAt: 'desc' } }).then((items) => items.map(normalizeSimpleRecord))
  }

  if (resource === 'boxes') {
    return prisma.box
      .findMany({
        where: listWhere(query, ['slug', 'titleJa', 'summaryJa', 'regionNameJa']),
        include: { boxSakes: true, boxRecipes: true, boxVideos: true, homeOverride: true },
        orderBy: { updatedAt: 'desc' },
      })
      .then((items) => items.map(normalizeSimpleRecord))
  }

  if (resource === 'sakes') {
    return prisma.sake.findMany({ where: listWhere(query, ['slug', 'nameJa', 'breweryNameJa', 'regionNameJa']), orderBy: { updatedAt: 'desc' } }).then((items) => items.map(normalizeSimpleRecord))
  }

  if (resource === 'recipes') {
    return prisma.recipeCard
      .findMany({ where: listWhere(query, ['slug', 'titleJa', 'summaryJa', 'dishNameJa']), include: { primaryVideo: true }, orderBy: { updatedAt: 'desc' } })
      .then((items) => items.map(normalizeSimpleRecord))
  }

  if (resource === 'videos') {
    return prisma.videoContent.findMany({ where: listWhere(query, ['slug', 'titleJa', 'summaryJa', 'storyThemeJa']), orderBy: statusOrder }).then((items) => items.map(normalizeSimpleRecord))
  }

  return prisma.faqItem.findMany({ where: listWhere(query, ['questionJa', 'answerJa', 'category']), orderBy: statusOrder }).then((items) => items.map(normalizeSimpleRecord))
}

export async function getCmsRecord(resource: CmsResourceKey, id: string) {
  await ensureCmsBootstrapData()

  if (resource === 'news') return prisma.news.findUnique({ where: { id } }).then((item) => (item ? normalizeSimpleRecord(item) : null))
  if (resource === 'concepts') return prisma.concept.findUnique({ where: { id } }).then((item) => (item ? normalizeSimpleRecord(item) : null))
  if (resource === 'sakes') return prisma.sake.findUnique({ where: { id } }).then((item) => (item ? normalizeSimpleRecord(item) : null))
  if (resource === 'recipes') return prisma.recipeCard.findUnique({ where: { id } }).then((item) => (item ? normalizeSimpleRecord(item) : null))
  if (resource === 'videos') return prisma.videoContent.findUnique({ where: { id } }).then((item) => (item ? normalizeSimpleRecord(item) : null))
  if (resource === 'faq') return prisma.faqItem.findUnique({ where: { id } }).then((item) => (item ? normalizeSimpleRecord(item) : null))

  if (resource === 'boxes') {
    const item = await prisma.box.findUnique({
      where: { id },
      include: { homeOverride: true, boxSakes: true, boxRecipes: true, boxVideos: true },
    })
    return item ? normalizeBoxRecord(item) : null
  }

  const item = await getSingletonRecord(resource)
  return item?.id === id ? item : null
}

function newsData(body: any) {
  return {
    slug: stringValue(body?.slug),
    titleJa: stringValue(body?.titleJa),
    titleZhCn: nullableString(body?.titleZhCn),
    summaryJa: stringValue(body?.summaryJa),
    summaryZhCn: nullableString(body?.summaryZhCn),
    bodyJa: stringValue(body?.bodyJa),
    bodyZhCn: nullableString(body?.bodyZhCn),
    coverImageUrl: nullableString(body?.coverImageUrl),
    categoryJa: nullableString(body?.categoryJa),
    categoryZhCn: nullableString(body?.categoryZhCn),
    status: statusValue(body?.status),
    publishedAt: dateValue(body?.publishedAt),
    sortOrder: numberValue(body?.sortOrder),
  }
}

function conceptData(body: any) {
  return {
    internalName: stringValue(body?.internalName),
    titleJa: stringValue(body?.titleJa),
    titleZhCn: nullableString(body?.titleZhCn),
    subtitleJa: nullableString(body?.subtitleJa),
    subtitleZhCn: nullableString(body?.subtitleZhCn),
    bodyJa: stringValue(body?.bodyJa),
    bodyZhCn: nullableString(body?.bodyZhCn),
    imageUrl: nullableString(body?.imageUrl),
    bullet1Ja: nullableString(body?.bullet1Ja),
    bullet1ZhCn: nullableString(body?.bullet1ZhCn),
    bullet1BodyJa: nullableString(body?.bullet1BodyJa),
    bullet1BodyZhCn: nullableString(body?.bullet1BodyZhCn),
    bullet2Ja: nullableString(body?.bullet2Ja),
    bullet2ZhCn: nullableString(body?.bullet2ZhCn),
    bullet2BodyJa: nullableString(body?.bullet2BodyJa),
    bullet2BodyZhCn: nullableString(body?.bullet2BodyZhCn),
    bullet3Ja: nullableString(body?.bullet3Ja),
    bullet3ZhCn: nullableString(body?.bullet3ZhCn),
    bullet3BodyJa: nullableString(body?.bullet3BodyJa),
    bullet3BodyZhCn: nullableString(body?.bullet3BodyZhCn),
    ctaLabelJa: nullableString(body?.ctaLabelJa),
    ctaLabelZhCn: nullableString(body?.ctaLabelZhCn),
    ctaLink: nullableString(body?.ctaLink),
    status: statusValue(body?.status),
  }
}

function sakeData(body: any) {
  return {
    slug: stringValue(body?.slug),
    nameJa: stringValue(body?.nameJa),
    nameZhCn: nullableString(body?.nameZhCn),
    breweryNameJa: nullableString(body?.breweryNameJa),
    breweryNameZhCn: nullableString(body?.breweryNameZhCn),
    regionNameJa: nullableString(body?.regionNameJa),
    regionNameZhCn: nullableString(body?.regionNameZhCn),
    typeLabelJa: nullableString(body?.typeLabelJa),
    typeLabelZhCn: nullableString(body?.typeLabelZhCn),
    flavorNotesJa: nullableString(body?.flavorNotesJa),
    flavorNotesZhCn: nullableString(body?.flavorNotesZhCn),
    pairingNotesJa: nullableString(body?.pairingNotesJa),
    pairingNotesZhCn: nullableString(body?.pairingNotesZhCn),
    descriptionJa: stringValue(body?.descriptionJa),
    descriptionZhCn: nullableString(body?.descriptionZhCn),
    imageUrl: nullableString(body?.imageUrl),
    status: statusValue(body?.status),
  }
}

function recipeData(body: any) {
  return {
    slug: stringValue(body?.slug),
    titleJa: stringValue(body?.titleJa),
    titleZhCn: nullableString(body?.titleZhCn),
    summaryJa: stringValue(body?.summaryJa),
    summaryZhCn: nullableString(body?.summaryZhCn),
    descriptionJa: stringValue(body?.descriptionJa),
    descriptionZhCn: nullableString(body?.descriptionZhCn),
    coverImageUrl: nullableString(body?.coverImageUrl),
    dishNameJa: nullableString(body?.dishNameJa),
    dishNameZhCn: nullableString(body?.dishNameZhCn),
    regionNameJa: nullableString(body?.regionNameJa),
    regionNameZhCn: nullableString(body?.regionNameZhCn),
    qrLabelJa: nullableString(body?.qrLabelJa),
    qrLabelZhCn: nullableString(body?.qrLabelZhCn),
    primaryVideoId: nullableString(body?.primaryVideoId),
    status: statusValue(body?.status),
  }
}

function videoData(body: any) {
  const youtubeUrl = stringValue(body?.youtubeUrl)

  return {
    slug: stringValue(body?.slug),
    titleJa: stringValue(body?.titleJa),
    titleZhCn: nullableString(body?.titleZhCn),
    summaryJa: stringValue(body?.summaryJa),
    summaryZhCn: nullableString(body?.summaryZhCn),
    bodyJa: stringValue(body?.bodyJa),
    bodyZhCn: nullableString(body?.bodyZhCn),
    youtubeUrl,
    youtubeVideoId: getYoutubeVideoId(youtubeUrl),
    thumbnailMode: Object.values(ThumbnailMode).includes(body?.thumbnailMode) ? body.thumbnailMode : ThumbnailMode.YOUTUBE_DEFAULT,
    thumbnailUrl: nullableString(body?.thumbnailUrl),
    ctaLabelJa: nullableString(body?.ctaLabelJa),
    ctaLabelZhCn: nullableString(body?.ctaLabelZhCn),
    ctaHref: nullableString(body?.ctaHref),
    pairingNotesJa: nullableString(body?.pairingNotesJa),
    pairingNotesZhCn: nullableString(body?.pairingNotesZhCn),
    storyThemeJa: nullableString(body?.storyThemeJa),
    storyThemeZhCn: nullableString(body?.storyThemeZhCn),
    qrGuidanceJa: nullableString(body?.qrGuidanceJa),
    qrGuidanceZhCn: nullableString(body?.qrGuidanceZhCn),
    visibility: Object.values(VideoVisibility).includes(body?.visibility) ? body.visibility : VideoVisibility.PUBLIC,
    status: statusValue(body?.status),
    isFeatured: booleanValue(body?.isFeatured),
    sortOrder: numberValue(body?.sortOrder),
    publishedAt: dateValue(body?.publishedAt),
  }
}

function faqData(body: any) {
  return {
    questionJa: stringValue(body?.questionJa),
    questionZhCn: nullableString(body?.questionZhCn),
    answerJa: stringValue(body?.answerJa),
    answerZhCn: nullableString(body?.answerZhCn),
    category: stringValue(body?.category) || 'general',
    status: statusValue(body?.status),
    sortOrder: numberValue(body?.sortOrder),
    featured: booleanValue(body?.featured),
    showOnHome: booleanValue(body?.showOnHome),
  }
}

function servicePageData(body: any) {
  return {
    status: statusValue(body?.status),
    heroKickerJa: stringValue(body?.heroKickerJa),
    heroKickerZhCn: nullableString(body?.heroKickerZhCn),
    heroTitleJa: stringValue(body?.heroTitleJa),
    heroTitleZhCn: nullableString(body?.heroTitleZhCn),
    heroSubtitleJa: nullableString(body?.heroSubtitleJa),
    heroSubtitleZhCn: nullableString(body?.heroSubtitleZhCn),
    heroImageUrl: nullableString(body?.heroImageUrl),
    shortIntroJa: stringValue(body?.shortIntroJa),
    shortIntroZhCn: nullableString(body?.shortIntroZhCn),
    compositionTitleJa: stringValue(body?.compositionTitleJa),
    compositionTitleZhCn: nullableString(body?.compositionTitleZhCn),
    compositionLeadJa: nullableString(body?.compositionLeadJa),
    compositionLeadZhCn: nullableString(body?.compositionLeadZhCn),
    compositionItems: jsonValue(body?.compositionItems),
    flowTitleJa: stringValue(body?.flowTitleJa),
    flowTitleZhCn: nullableString(body?.flowTitleZhCn),
    flowLeadJa: nullableString(body?.flowLeadJa),
    flowLeadZhCn: nullableString(body?.flowLeadZhCn),
    flowSteps: jsonValue(body?.flowSteps),
    mechanismTitleJa: stringValue(body?.mechanismTitleJa),
    mechanismTitleZhCn: nullableString(body?.mechanismTitleZhCn),
    mechanismLeadJa: nullableString(body?.mechanismLeadJa),
    mechanismLeadZhCn: nullableString(body?.mechanismLeadZhCn),
    mechanismItems: jsonValue(body?.mechanismItems),
    ctaTitleJa: nullableString(body?.ctaTitleJa),
    ctaTitleZhCn: nullableString(body?.ctaTitleZhCn),
    ctaDescriptionJa: nullableString(body?.ctaDescriptionJa),
    ctaDescriptionZhCn: nullableString(body?.ctaDescriptionZhCn),
    primaryCtaLabelJa: nullableString(body?.primaryCtaLabelJa),
    primaryCtaLabelZhCn: nullableString(body?.primaryCtaLabelZhCn),
    primaryCtaHref: nullableString(body?.primaryCtaHref),
    secondaryCtaLabelJa: nullableString(body?.secondaryCtaLabelJa),
    secondaryCtaLabelZhCn: nullableString(body?.secondaryCtaLabelZhCn),
    secondaryCtaHref: nullableString(body?.secondaryCtaHref),
  }
}

function experiencePageData(body: any) {
  return {
    status: statusValue(body?.status),
    heroKickerJa: stringValue(body?.heroKickerJa),
    heroKickerZhCn: nullableString(body?.heroKickerZhCn),
    heroTitleJa: stringValue(body?.heroTitleJa),
    heroTitleZhCn: nullableString(body?.heroTitleZhCn),
    heroSubtitleJa: nullableString(body?.heroSubtitleJa),
    heroSubtitleZhCn: nullableString(body?.heroSubtitleZhCn),
    heroImageUrl: nullableString(body?.heroImageUrl),
    shortIntroJa: stringValue(body?.shortIntroJa),
    shortIntroZhCn: nullableString(body?.shortIntroZhCn),
    unboxingTitleJa: stringValue(body?.unboxingTitleJa),
    unboxingTitleZhCn: nullableString(body?.unboxingTitleZhCn),
    unboxingLeadJa: nullableString(body?.unboxingLeadJa),
    unboxingLeadZhCn: nullableString(body?.unboxingLeadZhCn),
    unboxingItems: jsonValue(body?.unboxingItems),
    recipeCardTitleJa: stringValue(body?.recipeCardTitleJa),
    recipeCardTitleZhCn: nullableString(body?.recipeCardTitleZhCn),
    recipeCardLeadJa: nullableString(body?.recipeCardLeadJa),
    recipeCardLeadZhCn: nullableString(body?.recipeCardLeadZhCn),
    recipeCardItems: jsonValue(body?.recipeCardItems),
    videoLinkTitleJa: stringValue(body?.videoLinkTitleJa),
    videoLinkTitleZhCn: nullableString(body?.videoLinkTitleZhCn),
    videoLinkLeadJa: nullableString(body?.videoLinkLeadJa),
    videoLinkLeadZhCn: nullableString(body?.videoLinkLeadZhCn),
    videoLinkItems: jsonValue(body?.videoLinkItems),
    pairingTitleJa: stringValue(body?.pairingTitleJa),
    pairingTitleZhCn: nullableString(body?.pairingTitleZhCn),
    pairingLeadJa: nullableString(body?.pairingLeadJa),
    pairingLeadZhCn: nullableString(body?.pairingLeadZhCn),
    pairingItems: jsonValue(body?.pairingItems),
    cultureTitleJa: stringValue(body?.cultureTitleJa),
    cultureTitleZhCn: nullableString(body?.cultureTitleZhCn),
    cultureLeadJa: nullableString(body?.cultureLeadJa),
    cultureLeadZhCn: nullableString(body?.cultureLeadZhCn),
    cultureItems: jsonValue(body?.cultureItems),
    ctaTitleJa: nullableString(body?.ctaTitleJa),
    ctaTitleZhCn: nullableString(body?.ctaTitleZhCn),
    ctaDescriptionJa: nullableString(body?.ctaDescriptionJa),
    ctaDescriptionZhCn: nullableString(body?.ctaDescriptionZhCn),
    primaryCtaLabelJa: nullableString(body?.primaryCtaLabelJa),
    primaryCtaLabelZhCn: nullableString(body?.primaryCtaLabelZhCn),
    primaryCtaHref: nullableString(body?.primaryCtaHref),
    secondaryCtaLabelJa: nullableString(body?.secondaryCtaLabelJa),
    secondaryCtaLabelZhCn: nullableString(body?.secondaryCtaLabelZhCn),
    secondaryCtaHref: nullableString(body?.secondaryCtaHref),
  }
}

function videoPageSettingsData(body: any) {
  return {
    status: statusValue(body?.status),
    heroKickerJa: stringValue(body?.heroKickerJa),
    heroKickerZhCn: nullableString(body?.heroKickerZhCn),
    heroTitleJa: stringValue(body?.heroTitleJa),
    heroTitleZhCn: nullableString(body?.heroTitleZhCn),
    heroDescriptionJa: stringValue(body?.heroDescriptionJa),
    heroDescriptionZhCn: nullableString(body?.heroDescriptionZhCn),
    featuredSectionTitleJa: nullableString(body?.featuredSectionTitleJa),
    featuredSectionTitleZhCn: nullableString(body?.featuredSectionTitleZhCn),
    featuredSectionDescriptionJa: nullableString(body?.featuredSectionDescriptionJa),
    featuredSectionDescriptionZhCn: nullableString(body?.featuredSectionDescriptionZhCn),
    listSectionTitleJa: nullableString(body?.listSectionTitleJa),
    listSectionTitleZhCn: nullableString(body?.listSectionTitleZhCn),
    listSectionDescriptionJa: nullableString(body?.listSectionDescriptionJa),
    listSectionDescriptionZhCn: nullableString(body?.listSectionDescriptionZhCn),
    recipeSectionTitleJa: nullableString(body?.recipeSectionTitleJa),
    recipeSectionTitleZhCn: nullableString(body?.recipeSectionTitleZhCn),
    recipeSectionDescriptionJa: nullableString(body?.recipeSectionDescriptionJa),
    recipeSectionDescriptionZhCn: nullableString(body?.recipeSectionDescriptionZhCn),
    bottomPrimaryCtaLabelJa: nullableString(body?.bottomPrimaryCtaLabelJa),
    bottomPrimaryCtaLabelZhCn: nullableString(body?.bottomPrimaryCtaLabelZhCn),
    bottomPrimaryCtaHref: nullableString(body?.bottomPrimaryCtaHref),
    bottomSecondaryCtaLabelJa: nullableString(body?.bottomSecondaryCtaLabelJa),
    bottomSecondaryCtaLabelZhCn: nullableString(body?.bottomSecondaryCtaLabelZhCn),
    bottomSecondaryCtaHref: nullableString(body?.bottomSecondaryCtaHref),
    featuredVideoId: nullableString(body?.featuredVideoId),
  }
}

function faqPageData(body: any) {
  return {
    status: statusValue(body?.status),
    heroKickerJa: stringValue(body?.heroKickerJa),
    heroKickerZhCn: nullableString(body?.heroKickerZhCn),
    heroTitleJa: stringValue(body?.heroTitleJa),
    heroTitleZhCn: nullableString(body?.heroTitleZhCn),
    heroDescriptionJa: nullableString(body?.heroDescriptionJa),
    heroDescriptionZhCn: nullableString(body?.heroDescriptionZhCn),
    categoryNavTitleJa: nullableString(body?.categoryNavTitleJa),
    categoryNavTitleZhCn: nullableString(body?.categoryNavTitleZhCn),
    listTitleJa: nullableString(body?.listTitleJa),
    listTitleZhCn: nullableString(body?.listTitleZhCn),
    listDescriptionJa: nullableString(body?.listDescriptionJa),
    listDescriptionZhCn: nullableString(body?.listDescriptionZhCn),
    homeSectionKickerJa: nullableString(body?.homeSectionKickerJa),
    homeSectionKickerZhCn: nullableString(body?.homeSectionKickerZhCn),
    homeSectionTitleJa: nullableString(body?.homeSectionTitleJa),
    homeSectionTitleZhCn: nullableString(body?.homeSectionTitleZhCn),
    homeSectionDescriptionJa: nullableString(body?.homeSectionDescriptionJa),
    homeSectionDescriptionZhCn: nullableString(body?.homeSectionDescriptionZhCn),
  }
}

async function upsertVideoPageFeaturedItems(videoPageSettingsId: string, ids: string[]) {
  await prisma.videoPageFeaturedItem.deleteMany({ where: { videoPageSettingsId } })

  if (ids.length === 0) {
    return
  }

  await prisma.videoPageFeaturedItem.createMany({
    data: ids.map((videoId, index) => ({
      videoPageSettingsId,
      videoId,
      sortOrder: index + 1,
    })),
    skipDuplicates: true,
  })
}

async function createSingletonRecord(resource: CmsResourceKey, body: any) {
  const existing = await getSingletonRecord(resource)

  if (existing) {
    return updateCmsRecord(resource, existing.id, body)
  }

  if (resource === 'service-page') return prisma.servicePageContent.create({ data: servicePageData(body) }).then(normalizeServicePage)
  if (resource === 'experience-page') return prisma.experiencePageContent.create({ data: experiencePageData(body) }).then(normalizeExperiencePage)
  if (resource === 'faq-page') return prisma.faqPageContent.create({ data: faqPageData(body) }).then(normalizeSimpleRecord)

  const item = await prisma.videoPageSettings.create({ data: videoPageSettingsData(body) })
  await upsertVideoPageFeaturedItems(item.id, splitIds(body?.secondaryFeaturedVideoIds))
  return getCmsRecord('video-page-settings', item.id)
}

export async function createCmsRecord(resource: CmsResourceKey, body: any) {
  await ensureCmsBootstrapData()

  if (singletonResources.has(resource)) {
    return createSingletonRecord(resource, body)
  }

  if (resource === 'news') return prisma.news.create({ data: newsData(body) }).then(normalizeSimpleRecord)
  if (resource === 'concepts') return prisma.concept.create({ data: conceptData(body) }).then(normalizeSimpleRecord)
  if (resource === 'sakes') return prisma.sake.create({ data: sakeData(body) }).then(normalizeSimpleRecord)
  if (resource === 'recipes') return prisma.recipeCard.create({ data: recipeData(body) }).then(normalizeSimpleRecord)
  if (resource === 'videos') return prisma.videoContent.create({ data: videoData(body) }).then(normalizeSimpleRecord)
  if (resource === 'faq') return prisma.faqItem.create({ data: faqData(body) }).then(normalizeSimpleRecord)

  return createBoxRecord(body)
}

async function replaceBoxRelations(boxId: string, body: any) {
  const sakeLinks = Array.isArray(body?.sakeLinks) ? body.sakeLinks : []
  const recipeLinks = Array.isArray(body?.recipeLinks) ? body.recipeLinks : []
  const videoLinks = Array.isArray(body?.videoLinks) ? body.videoLinks : []

  await prisma.$transaction([
    prisma.boxSake.deleteMany({ where: { boxId } }),
    prisma.boxRecipe.deleteMany({ where: { boxId } }),
    prisma.boxVideo.deleteMany({ where: { boxId } }),
  ])

  if (sakeLinks.length > 0) {
    await prisma.boxSake.createMany({
      data: sakeLinks.map((link: any, index: number) => ({
        boxId,
        sakeId: stringValue(link.id),
        sortOrder: numberValue(link.sortOrder) || index + 1,
        isPrimary: booleanValue(link.isPrimary),
      })),
      skipDuplicates: true,
    })
  }

  if (recipeLinks.length > 0) {
    await prisma.boxRecipe.createMany({
      data: recipeLinks.map((link: any, index: number) => ({
        boxId,
        recipeId: stringValue(link.id),
        sortOrder: numberValue(link.sortOrder) || index + 1,
      })),
      skipDuplicates: true,
    })
  }

  if (videoLinks.length > 0) {
    await prisma.boxVideo.createMany({
      data: videoLinks.map((link: any, index: number) => ({
        boxId,
        videoId: stringValue(link.id),
        sortOrder: numberValue(link.sortOrder) || index + 1,
        isPrimary: booleanValue(link.isPrimary),
      })),
      skipDuplicates: true,
    })
  }
}

function boxData(body: any) {
  return {
    slug: stringValue(body?.slug),
    titleJa: stringValue(body?.titleJa),
    titleZhCn: nullableString(body?.titleZhCn),
    shortTitleJa: nullableString(body?.shortTitleJa),
    shortTitleZhCn: nullableString(body?.shortTitleZhCn),
    issueLabelJa: nullableString(body?.issueLabelJa),
    issueLabelZhCn: nullableString(body?.issueLabelZhCn),
    themeLabelJa: nullableString(body?.themeLabelJa),
    themeLabelZhCn: nullableString(body?.themeLabelZhCn),
    summaryJa: stringValue(body?.summaryJa),
    summaryZhCn: nullableString(body?.summaryZhCn),
    descriptionJa: stringValue(body?.descriptionJa),
    descriptionZhCn: nullableString(body?.descriptionZhCn),
    coverImageUrl: nullableString(body?.coverImageUrl),
    heroImageUrl: nullableString(body?.heroImageUrl),
    regionNameJa: nullableString(body?.regionNameJa),
    regionNameZhCn: nullableString(body?.regionNameZhCn),
    status: statusValue(body?.status),
    availableFrom: dateValue(body?.availableFrom),
    availableTo: dateValue(body?.availableTo),
  }
}

function boxHomeOverrideData(body: any) {
  return {
    homeBadgeJa: nullableString(body?.homeBadgeJa),
    homeBadgeZhCn: nullableString(body?.homeBadgeZhCn),
    homeTitleJa: nullableString(body?.homeTitleJa),
    homeTitleZhCn: nullableString(body?.homeTitleZhCn),
    homeSubtitleJa: nullableString(body?.homeSubtitleJa),
    homeSubtitleZhCn: nullableString(body?.homeSubtitleZhCn),
    homeSummaryJa: nullableString(body?.homeSummaryJa),
    homeSummaryZhCn: nullableString(body?.homeSummaryZhCn),
    primaryCtaLabelJa: nullableString(body?.primaryCtaLabelJa),
    primaryCtaLabelZhCn: nullableString(body?.primaryCtaLabelZhCn),
    primaryCtaLink: nullableString(body?.primaryCtaLink),
    secondaryCtaLabelJa: nullableString(body?.secondaryCtaLabelJa),
    secondaryCtaLabelZhCn: nullableString(body?.secondaryCtaLabelZhCn),
    secondaryCtaLink: nullableString(body?.secondaryCtaLink),
  }
}

async function createBoxRecord(body: any) {
  const item = await prisma.box.create({ data: boxData(body) })
  await prisma.boxHomeOverride.create({ data: { boxId: item.id, ...boxHomeOverrideData(body) } })
  await replaceBoxRelations(item.id, body)
  return getCmsRecord('boxes', item.id)
}

export async function updateCmsRecord(resource: CmsResourceKey, id: string, body: any) {
  await ensureCmsBootstrapData()

  if (resource === 'news') return prisma.news.update({ where: { id }, data: newsData(body) }).then(normalizeSimpleRecord)
  if (resource === 'concepts') return prisma.concept.update({ where: { id }, data: conceptData(body) }).then(normalizeSimpleRecord)
  if (resource === 'sakes') return prisma.sake.update({ where: { id }, data: sakeData(body) }).then(normalizeSimpleRecord)
  if (resource === 'recipes') return prisma.recipeCard.update({ where: { id }, data: recipeData(body) }).then(normalizeSimpleRecord)
  if (resource === 'videos') return prisma.videoContent.update({ where: { id }, data: videoData(body) }).then(normalizeSimpleRecord)
  if (resource === 'faq') return prisma.faqItem.update({ where: { id }, data: faqData(body) }).then(normalizeSimpleRecord)
  if (resource === 'service-page') return prisma.servicePageContent.update({ where: { id }, data: servicePageData(body) }).then(normalizeServicePage)
  if (resource === 'experience-page') return prisma.experiencePageContent.update({ where: { id }, data: experiencePageData(body) }).then(normalizeExperiencePage)
  if (resource === 'faq-page') return prisma.faqPageContent.update({ where: { id }, data: faqPageData(body) }).then(normalizeSimpleRecord)
  if (resource === 'video-page-settings') {
    await prisma.videoPageSettings.update({ where: { id }, data: videoPageSettingsData(body) })
    await upsertVideoPageFeaturedItems(id, splitIds(body?.secondaryFeaturedVideoIds))
    return getCmsRecord(resource, id)
  }

  await prisma.box.update({ where: { id }, data: boxData(body) })
  await prisma.boxHomeOverride.upsert({
    where: { boxId: id },
    create: { boxId: id, ...boxHomeOverrideData(body) },
    update: boxHomeOverrideData(body),
  })
  await replaceBoxRelations(id, body)
  return getCmsRecord('boxes', id)
}

export async function archiveCmsRecord(resource: CmsResourceKey, id: string) {
  return updateCmsRecord(resource, id, {
    ...(await getCmsRecord(resource, id)),
    status: ContentStatus.ARCHIVED,
  })
}

export async function getCmsReferenceOptions() {
  await ensureCmsBootstrapData()

  const [concepts, boxes, videos, news, sakes, recipes] = await Promise.all([
    prisma.concept.findMany({ where: { status: { not: ContentStatus.ARCHIVED } }, orderBy: { updatedAt: 'desc' } }),
    prisma.box.findMany({ where: { status: { not: ContentStatus.ARCHIVED } }, orderBy: { updatedAt: 'desc' } }),
    prisma.videoContent.findMany({ where: { status: { not: ContentStatus.ARCHIVED } }, orderBy: [{ sortOrder: 'asc' }, { updatedAt: 'desc' }] }),
    prisma.news.findMany({ where: { status: { not: ContentStatus.ARCHIVED } }, orderBy: [{ sortOrder: 'asc' }, { updatedAt: 'desc' }] }),
    prisma.sake.findMany({ where: { status: { not: ContentStatus.ARCHIVED } }, orderBy: { updatedAt: 'desc' } }),
    prisma.recipeCard.findMany({ where: { status: { not: ContentStatus.ARCHIVED } }, orderBy: { updatedAt: 'desc' } }),
  ])

  const toOption = (item: { id: string; titleJa?: string; nameJa?: string; internalName?: string; slug?: string }): OptionItem => ({
    id: item.id,
    label: item.titleJa ?? item.nameJa ?? item.internalName ?? item.slug ?? item.id,
  })

  return {
    concepts: concepts.map(toOption),
    boxes: boxes.map(toOption),
    videos: videos.map(toOption),
    news: news.map(toOption),
    sakes: sakes.map(toOption),
    recipes: recipes.map(toOption),
  }
}

export async function getHomeSettingsRecord() {
  await ensureCmsBootstrapData()

  const item = await prisma.homeSettings.findFirst({
    include: {
      featuredNews: { orderBy: { sortOrder: 'asc' } },
      recommendedBoxes: { orderBy: { sortOrder: 'asc' } },
    },
    orderBy: { updatedAt: 'desc' },
  })

  if (!item) {
    throw new Error('ホーム設定が見つかりません。')
  }

  return {
    ...normalizeSimpleRecord(item),
    activeConceptId: item.activeConceptId ?? '',
    featuredBoxId: item.featuredBoxId ?? '',
    featuredVideoId: item.featuredVideoId ?? '',
    featuredNewsIds: item.featuredNews.map((news) => news.newsId),
    recommendedBoxIds: item.recommendedBoxes.map((box) => box.boxId),
  }
}

export async function updateHomeSettings(body: any) {
  await ensureCmsBootstrapData()

  const current = await prisma.homeSettings.findFirst({ orderBy: { updatedAt: 'desc' } })

  if (!current) {
    throw new Error('ホーム設定が見つかりません。')
  }

  const featuredNewsMode = Object.values(FeaturedNewsMode).includes(body?.featuredNewsMode) ? body.featuredNewsMode : FeaturedNewsMode.LATEST

  await prisma.homeSettings.update({
    where: { id: current.id },
    data: {
      heroKickerJa: stringValue(body?.heroKickerJa),
      heroKickerZhCn: nullableString(body?.heroKickerZhCn),
      heroTitleJa: stringValue(body?.heroTitleJa),
      heroTitleZhCn: nullableString(body?.heroTitleZhCn),
      heroDescriptionJa: stringValue(body?.heroDescriptionJa),
      heroDescriptionZhCn: nullableString(body?.heroDescriptionZhCn),
      heroPrimaryCtaLabelJa: stringValue(body?.heroPrimaryCtaLabelJa),
      heroPrimaryCtaLabelZhCn: nullableString(body?.heroPrimaryCtaLabelZhCn),
      heroPrimaryCtaHref: stringValue(body?.heroPrimaryCtaHref),
      heroSecondaryCtaLabelJa: stringValue(body?.heroSecondaryCtaLabelJa),
      heroSecondaryCtaLabelZhCn: nullableString(body?.heroSecondaryCtaLabelZhCn),
      heroSecondaryCtaHref: stringValue(body?.heroSecondaryCtaHref),
      heroNoticeJa: stringValue(body?.heroNoticeJa),
      heroNoticeZhCn: nullableString(body?.heroNoticeZhCn),
      heroStat1ValueJa: nullableString(body?.heroStat1ValueJa),
      heroStat1ValueZhCn: nullableString(body?.heroStat1ValueZhCn),
      heroStat1LabelJa: nullableString(body?.heroStat1LabelJa),
      heroStat1LabelZhCn: nullableString(body?.heroStat1LabelZhCn),
      heroStat2ValueJa: nullableString(body?.heroStat2ValueJa),
      heroStat2ValueZhCn: nullableString(body?.heroStat2ValueZhCn),
      heroStat2LabelJa: nullableString(body?.heroStat2LabelJa),
      heroStat2LabelZhCn: nullableString(body?.heroStat2LabelZhCn),
      heroStat3ValueJa: nullableString(body?.heroStat3ValueJa),
      heroStat3ValueZhCn: nullableString(body?.heroStat3ValueZhCn),
      heroStat3LabelJa: nullableString(body?.heroStat3LabelJa),
      heroStat3LabelZhCn: nullableString(body?.heroStat3LabelZhCn),
      featuredVideoKickerJa: nullableString(body?.featuredVideoKickerJa),
      featuredVideoKickerZhCn: nullableString(body?.featuredVideoKickerZhCn),
      featuredVideoTitleJa: nullableString(body?.featuredVideoTitleJa),
      featuredVideoTitleZhCn: nullableString(body?.featuredVideoTitleZhCn),
      featuredVideoDescriptionJa: nullableString(body?.featuredVideoDescriptionJa),
      featuredVideoDescriptionZhCn: nullableString(body?.featuredVideoDescriptionZhCn),
      featuredVideoCtaLabelJa: nullableString(body?.featuredVideoCtaLabelJa),
      featuredVideoCtaLabelZhCn: nullableString(body?.featuredVideoCtaLabelZhCn),
      featuredVideoCtaHref: nullableString(body?.featuredVideoCtaHref),
      finalCtaKickerJa: nullableString(body?.finalCtaKickerJa),
      finalCtaKickerZhCn: nullableString(body?.finalCtaKickerZhCn),
      finalCtaTitleJa: nullableString(body?.finalCtaTitleJa),
      finalCtaTitleZhCn: nullableString(body?.finalCtaTitleZhCn),
      finalCtaDescriptionJa: nullableString(body?.finalCtaDescriptionJa),
      finalCtaDescriptionZhCn: nullableString(body?.finalCtaDescriptionZhCn),
      finalPrimaryCtaLabelJa: nullableString(body?.finalPrimaryCtaLabelJa),
      finalPrimaryCtaLabelZhCn: nullableString(body?.finalPrimaryCtaLabelZhCn),
      finalPrimaryCtaHref: nullableString(body?.finalPrimaryCtaHref),
      finalSecondaryCtaLabelJa: nullableString(body?.finalSecondaryCtaLabelJa),
      finalSecondaryCtaLabelZhCn: nullableString(body?.finalSecondaryCtaLabelZhCn),
      finalSecondaryCtaHref: nullableString(body?.finalSecondaryCtaHref),
      featuredNewsMode,
      activeConceptId: nullableString(body?.activeConceptId),
      featuredBoxId: nullableString(body?.featuredBoxId),
      featuredVideoId: nullableString(body?.featuredVideoId),
    },
  })

  await prisma.homeFeaturedNews.deleteMany({ where: { homeSettingsId: current.id } })
  await prisma.homeRecommendedBox.deleteMany({ where: { homeSettingsId: current.id } })

  const featuredNewsIds = Array.isArray(body?.featuredNewsIds) ? body.featuredNewsIds.map(stringValue).filter(Boolean) : []
  const recommendedBoxIds = Array.isArray(body?.recommendedBoxIds) ? body.recommendedBoxIds.map(stringValue).filter(Boolean) : []

  if (featuredNewsIds.length > 0) {
    await prisma.homeFeaturedNews.createMany({
      data: featuredNewsIds.map((newsId: string, index: number) => ({ homeSettingsId: current.id, newsId, sortOrder: index + 1 })),
      skipDuplicates: true,
    })
  }

  if (recommendedBoxIds.length > 0) {
    await prisma.homeRecommendedBox.createMany({
      data: recommendedBoxIds.map((boxId: string, index: number) => ({ homeSettingsId: current.id, boxId, sortOrder: index + 1 })),
      skipDuplicates: true,
    })
  }

  return getHomeSettingsRecord()
}
