import { ContentStatus, FeaturedNewsMode, ThumbnailMode, VideoVisibility } from '@prisma/client'
import type { Box, BoxHomeOverride, Concept, ExperiencePageContent, FaqItem, FaqPageContent, News, RecipeCard, Sake, ServicePageContent, VideoContent, VideoPageSettings } from '@prisma/client'
import type {
  BoxDetailResponse,
  BoxSummary,
  CmsLocale,
  ConceptContent,
  ExperiencePageResponse,
  FaqItemSummary,
  FaqPageResponse,
  HomePageResponse,
  NewsCard,
  RecipeSummary,
  SakeSummary,
  ServicePageResponse,
  VideoDetailResponse,
  VideoListResponse,
  VideoSummary,
  VideosPageResponse,
} from '@/lib/cms/types'
import { getYoutubeThumbnail, parseLocalizedItems, parseLocalizedSteps, pickLocalizedNullableText, pickLocalizedText } from '@/lib/cms/helpers'
import { prisma } from '@/lib/prisma'
import { ensureCmsBootstrapData } from '@/lib/server/cms-bootstrap'

type BoxWithRelations = Box & {
  homeOverride: BoxHomeOverride | null
  boxSakes: Array<{
    isPrimary: boolean
    sortOrder: number
    sake: Sake
  }>
  boxRecipes: Array<{
    sortOrder: number
    recipe: RecipeCard & {
      primaryVideo: VideoContent | null
    }
  }>
  boxVideos: Array<{
    isPrimary: boolean
    sortOrder: number
    video: VideoContent
  }>
}

function serializeConcept(locale: CmsLocale, concept: Concept | null): ConceptContent | null {
  if (!concept) {
    return null
  }

  const bullets = [
    {
      title: pickLocalizedNullableText(locale, concept.bullet1Ja, concept.bullet1ZhCn),
      body: pickLocalizedNullableText(locale, concept.bullet1BodyJa, concept.bullet1BodyZhCn),
    },
    {
      title: pickLocalizedNullableText(locale, concept.bullet2Ja, concept.bullet2ZhCn),
      body: pickLocalizedNullableText(locale, concept.bullet2BodyJa, concept.bullet2BodyZhCn),
    },
    {
      title: pickLocalizedNullableText(locale, concept.bullet3Ja, concept.bullet3ZhCn),
      body: pickLocalizedNullableText(locale, concept.bullet3BodyJa, concept.bullet3BodyZhCn),
    },
  ]
    .map((item) => {
      if (!item.title) {
        return null
      }

      return item
    })
    .filter((item): item is { title: string; body: string | null } => Boolean(item))

  return {
    id: concept.id,
    internalName: concept.internalName,
    title: pickLocalizedText(locale, concept.titleJa, concept.titleZhCn),
    subtitle: pickLocalizedNullableText(locale, concept.subtitleJa, concept.subtitleZhCn),
    body: pickLocalizedText(locale, concept.bodyJa, concept.bodyZhCn),
    imageUrl: concept.imageUrl,
    bullets,
    ctaLabel: pickLocalizedNullableText(locale, concept.ctaLabelJa, concept.ctaLabelZhCn),
    ctaLink: concept.ctaLink ?? null,
  }
}

function serializeNews(locale: CmsLocale, news: News): NewsCard {
  return {
    id: news.id,
    slug: news.slug,
    title: pickLocalizedText(locale, news.titleJa, news.titleZhCn),
    summary: pickLocalizedText(locale, news.summaryJa, news.summaryZhCn),
    category: pickLocalizedNullableText(locale, news.categoryJa, news.categoryZhCn) ?? '',
    coverImageUrl: news.coverImageUrl ?? null,
    publishedAt: news.publishedAt?.toISOString() ?? null,
  }
}

function serializeSake(locale: CmsLocale, sake: Sake, isPrimary = false): SakeSummary {
  return {
    id: sake.id,
    slug: sake.slug,
    name: pickLocalizedText(locale, sake.nameJa, sake.nameZhCn),
    breweryName: pickLocalizedNullableText(locale, sake.breweryNameJa, sake.breweryNameZhCn),
    regionName: pickLocalizedNullableText(locale, sake.regionNameJa, sake.regionNameZhCn),
    typeLabel: pickLocalizedNullableText(locale, sake.typeLabelJa, sake.typeLabelZhCn),
    flavorNotes: pickLocalizedNullableText(locale, sake.flavorNotesJa, sake.flavorNotesZhCn),
    pairingNotes: pickLocalizedNullableText(locale, sake.pairingNotesJa, sake.pairingNotesZhCn),
    description: pickLocalizedText(locale, sake.descriptionJa, sake.descriptionZhCn),
    imageUrl: sake.imageUrl ?? null,
    isPrimary,
  }
}

function serializeRecipe(locale: CmsLocale, recipe: RecipeCard & { primaryVideo: VideoContent | null }): RecipeSummary {
  return {
    id: recipe.id,
    slug: recipe.slug,
    title: pickLocalizedText(locale, recipe.titleJa, recipe.titleZhCn),
    summary: pickLocalizedText(locale, recipe.summaryJa, recipe.summaryZhCn),
    description: pickLocalizedText(locale, recipe.descriptionJa, recipe.descriptionZhCn),
    coverImageUrl: recipe.coverImageUrl ?? null,
    dishName: pickLocalizedNullableText(locale, recipe.dishNameJa, recipe.dishNameZhCn),
    regionName: pickLocalizedNullableText(locale, recipe.regionNameJa, recipe.regionNameZhCn),
    qrLabel: pickLocalizedNullableText(locale, recipe.qrLabelJa, recipe.qrLabelZhCn),
    primaryVideoSlug: recipe.primaryVideo?.slug ?? null,
    primaryVideoTitle: recipe.primaryVideo ? pickLocalizedText(locale, recipe.primaryVideo.titleJa, recipe.primaryVideo.titleZhCn) : null,
  }
}

function serializeVideo(locale: CmsLocale, video: VideoContent, relatedBox: { slug: string; title: string } | null = null): VideoSummary {
  const derivedThumbnail = video.thumbnailMode === ThumbnailMode.YOUTUBE_DEFAULT ? getYoutubeThumbnail(video.youtubeVideoId) : null

  return {
    id: video.id,
    slug: video.slug,
    title: pickLocalizedText(locale, video.titleJa, video.titleZhCn),
    summary: pickLocalizedText(locale, video.summaryJa, video.summaryZhCn),
    body: pickLocalizedText(locale, video.bodyJa, video.bodyZhCn),
    youtubeUrl: video.youtubeUrl,
    youtubeVideoId: video.youtubeVideoId,
    thumbnailUrl: video.thumbnailUrl ?? derivedThumbnail,
    ctaLabel: pickLocalizedNullableText(locale, video.ctaLabelJa, video.ctaLabelZhCn),
    ctaHref: video.ctaHref ?? null,
    pairingNotes: pickLocalizedNullableText(locale, video.pairingNotesJa, video.pairingNotesZhCn),
    storyTheme: pickLocalizedNullableText(locale, video.storyThemeJa, video.storyThemeZhCn),
    qrGuidance: pickLocalizedNullableText(locale, video.qrGuidanceJa, video.qrGuidanceZhCn),
    isFeatured: video.isFeatured,
    publishedAt: video.publishedAt?.toISOString() ?? null,
    relatedBox,
  }
}

function serializeBox(locale: CmsLocale, box: BoxWithRelations): BoxSummary {
  const sakes = [...box.boxSakes]
    .sort((left, right) => left.sortOrder - right.sortOrder)
    .map((item) => serializeSake(locale, item.sake, item.isPrimary))
  const recipes = [...box.boxRecipes]
    .sort((left, right) => left.sortOrder - right.sortOrder)
    .map((item) => serializeRecipe(locale, item.recipe))
  const videos = [...box.boxVideos]
    .sort((left, right) => left.sortOrder - right.sortOrder)
    .map((item) =>
      serializeVideo(locale, item.video, {
        slug: box.slug,
        title: pickLocalizedText(locale, box.titleJa, box.titleZhCn),
      }),
    )

  return {
    id: box.id,
    slug: box.slug,
    title: pickLocalizedText(locale, box.titleJa, box.titleZhCn),
    shortTitle: pickLocalizedNullableText(locale, box.shortTitleJa, box.shortTitleZhCn),
    issueLabel: pickLocalizedNullableText(locale, box.issueLabelJa, box.issueLabelZhCn),
    themeLabel: pickLocalizedNullableText(locale, box.themeLabelJa, box.themeLabelZhCn),
    summary: pickLocalizedText(locale, box.summaryJa, box.summaryZhCn),
    description: pickLocalizedText(locale, box.descriptionJa, box.descriptionZhCn),
    coverImageUrl: box.coverImageUrl ?? null,
    heroImageUrl: box.heroImageUrl ?? null,
    regionName: pickLocalizedNullableText(locale, box.regionNameJa, box.regionNameZhCn),
    availableFrom: box.availableFrom?.toISOString() ?? null,
    availableTo: box.availableTo?.toISOString() ?? null,
    homeBadge: box.homeOverride ? pickLocalizedNullableText(locale, box.homeOverride.homeBadgeJa, box.homeOverride.homeBadgeZhCn) : null,
    homeTitle: box.homeOverride ? pickLocalizedNullableText(locale, box.homeOverride.homeTitleJa, box.homeOverride.homeTitleZhCn) : null,
    homeSubtitle: box.homeOverride ? pickLocalizedNullableText(locale, box.homeOverride.homeSubtitleJa, box.homeOverride.homeSubtitleZhCn) : null,
    homeSummary: box.homeOverride ? pickLocalizedNullableText(locale, box.homeOverride.homeSummaryJa, box.homeOverride.homeSummaryZhCn) : null,
    primaryCtaLabel: box.homeOverride ? pickLocalizedNullableText(locale, box.homeOverride.primaryCtaLabelJa, box.homeOverride.primaryCtaLabelZhCn) : null,
    primaryCtaLink: box.homeOverride?.primaryCtaLink ?? null,
    secondaryCtaLabel: box.homeOverride ? pickLocalizedNullableText(locale, box.homeOverride.secondaryCtaLabelJa, box.homeOverride.secondaryCtaLabelZhCn) : null,
    secondaryCtaLink: box.homeOverride?.secondaryCtaLink ?? null,
    sakes,
    recipes,
    videos,
  }
}

async function getPublishedBoxById(id: string | null | undefined) {
  if (!id) {
    return null
  }

  return prisma.box.findFirst({
    where: {
      id,
      status: ContentStatus.PUBLISHED,
    },
    include: {
      homeOverride: true,
      boxSakes: {
        include: {
          sake: true,
        },
      },
      boxRecipes: {
        include: {
          recipe: {
            include: {
              primaryVideo: true,
            },
          },
        },
      },
      boxVideos: {
        include: {
          video: true,
        },
      },
    },
  })
}

export async function getHomePageData(locale: CmsLocale): Promise<HomePageResponse> {
  await ensureCmsBootstrapData()

  const homeSettings = await prisma.homeSettings.findFirst({
    include: {
      activeConcept: true,
      featuredVideo: true,
      featuredNews: {
        include: {
          news: true,
        },
        orderBy: {
          sortOrder: 'asc',
        },
      },
      recommendedBoxes: {
        include: {
          box: {
            include: {
              homeOverride: true,
              boxSakes: {
                include: {
                  sake: true,
                },
              },
              boxRecipes: {
                include: {
                  recipe: {
                    include: {
                      primaryVideo: true,
                    },
                  },
                },
              },
              boxVideos: {
                include: {
                  video: true,
                },
              },
            },
          },
        },
        orderBy: {
          sortOrder: 'asc',
        },
      },
    },
  })

  if (!homeSettings) {
    throw new Error('ホーム設定が見つかりません。')
  }

  const featuredBox = await getPublishedBoxById(homeSettings.featuredBoxId)

  const news =
    homeSettings.featuredNewsMode === FeaturedNewsMode.MANUAL
      ? homeSettings.featuredNews
          .map((item) => item.news)
          .filter((item) => item.status === ContentStatus.PUBLISHED)
          .map((item) => serializeNews(locale, item))
      : (
          await prisma.news.findMany({
            where: {
              status: ContentStatus.PUBLISHED,
            },
            orderBy: [{ publishedAt: 'desc' }, { sortOrder: 'asc' }],
            take: 3,
          })
        ).map((item) => serializeNews(locale, item))

  const [faqPage, homeFaqItems] = await Promise.all([
    prisma.faqPageContent.findFirst({
      where: { status: ContentStatus.PUBLISHED },
      orderBy: { updatedAt: 'desc' },
    }),
    prisma.faqItem.findMany({
      where: {
        status: ContentStatus.PUBLISHED,
        OR: [{ showOnHome: true }, { featured: true }],
      },
      orderBy: [{ sortOrder: 'asc' }, { updatedAt: 'desc' }],
      take: 4,
    }),
  ])

  return {
    locale,
    hero: {
      kicker: pickLocalizedText(locale, homeSettings.heroKickerJa, homeSettings.heroKickerZhCn),
      title: pickLocalizedText(locale, homeSettings.heroTitleJa, homeSettings.heroTitleZhCn),
      description: pickLocalizedText(locale, homeSettings.heroDescriptionJa, homeSettings.heroDescriptionZhCn),
      primaryCtaLabel: pickLocalizedText(locale, homeSettings.heroPrimaryCtaLabelJa, homeSettings.heroPrimaryCtaLabelZhCn),
      primaryCtaHref: homeSettings.heroPrimaryCtaHref,
      secondaryCtaLabel: pickLocalizedText(locale, homeSettings.heroSecondaryCtaLabelJa, homeSettings.heroSecondaryCtaLabelZhCn),
      secondaryCtaHref: homeSettings.heroSecondaryCtaHref,
      notice: pickLocalizedText(locale, homeSettings.heroNoticeJa, homeSettings.heroNoticeZhCn),
      stats: [
        {
          value: pickLocalizedText(locale, homeSettings.heroStat1ValueJa, homeSettings.heroStat1ValueZhCn),
          label: pickLocalizedText(locale, homeSettings.heroStat1LabelJa, homeSettings.heroStat1LabelZhCn),
        },
        {
          value: pickLocalizedText(locale, homeSettings.heroStat2ValueJa, homeSettings.heroStat2ValueZhCn),
          label: pickLocalizedText(locale, homeSettings.heroStat2LabelJa, homeSettings.heroStat2LabelZhCn),
        },
        {
          value: pickLocalizedText(locale, homeSettings.heroStat3ValueJa, homeSettings.heroStat3ValueZhCn),
          label: pickLocalizedText(locale, homeSettings.heroStat3LabelJa, homeSettings.heroStat3LabelZhCn),
        },
      ].filter((item) => item.value.trim().length > 0 || item.label.trim().length > 0),
    },
    concept: homeSettings.activeConcept ? serializeConcept(locale, homeSettings.activeConcept) : null,
    featuredBox: featuredBox ? serializeBox(locale, featuredBox as BoxWithRelations) : null,
    featuredVideo: {
      kicker: pickLocalizedNullableText(locale, homeSettings.featuredVideoKickerJa, homeSettings.featuredVideoKickerZhCn),
      title: pickLocalizedNullableText(locale, homeSettings.featuredVideoTitleJa, homeSettings.featuredVideoTitleZhCn),
      description: pickLocalizedNullableText(
        locale,
        homeSettings.featuredVideoDescriptionJa,
        homeSettings.featuredVideoDescriptionZhCn,
      ),
      ctaLabel: pickLocalizedNullableText(locale, homeSettings.featuredVideoCtaLabelJa, homeSettings.featuredVideoCtaLabelZhCn),
      ctaHref: homeSettings.featuredVideoCtaHref ?? null,
      video:
        homeSettings.featuredVideo && homeSettings.featuredVideo.status === ContentStatus.PUBLISHED && homeSettings.featuredVideo.visibility === VideoVisibility.PUBLIC
          ? serializeVideo(locale, homeSettings.featuredVideo, featuredBox ? { slug: featuredBox.slug, title: pickLocalizedText(locale, featuredBox.titleJa, featuredBox.titleZhCn) } : null)
          : null,
    },
    news,
    recommendedBoxes: homeSettings.recommendedBoxes
      .map((item) => item.box)
      .filter((item) => item.status === ContentStatus.PUBLISHED)
      .map((item) => serializeBox(locale, item as BoxWithRelations)),
    finalCta: {
      kicker: pickLocalizedNullableText(locale, homeSettings.finalCtaKickerJa, homeSettings.finalCtaKickerZhCn),
      title: pickLocalizedNullableText(locale, homeSettings.finalCtaTitleJa, homeSettings.finalCtaTitleZhCn),
      description: pickLocalizedNullableText(locale, homeSettings.finalCtaDescriptionJa, homeSettings.finalCtaDescriptionZhCn),
      primaryCtaLabel: pickLocalizedNullableText(locale, homeSettings.finalPrimaryCtaLabelJa, homeSettings.finalPrimaryCtaLabelZhCn),
      primaryCtaHref: homeSettings.finalPrimaryCtaHref ?? null,
      secondaryCtaLabel: pickLocalizedNullableText(locale, homeSettings.finalSecondaryCtaLabelJa, homeSettings.finalSecondaryCtaLabelZhCn),
      secondaryCtaHref: homeSettings.finalSecondaryCtaHref ?? null,
    },
    faq: {
      kicker: faqPage ? pickLocalizedNullableText(locale, faqPage.homeSectionKickerJa, faqPage.homeSectionKickerZhCn) : null,
      title: faqPage ? pickLocalizedNullableText(locale, faqPage.homeSectionTitleJa, faqPage.homeSectionTitleZhCn) : null,
      description: faqPage ? pickLocalizedNullableText(locale, faqPage.homeSectionDescriptionJa, faqPage.homeSectionDescriptionZhCn) : null,
      items: homeFaqItems.map((item) => serializeFaqItem(locale, item)),
    },
  }
}

export async function getBoxDetailData(locale: CmsLocale, slug: string): Promise<BoxDetailResponse> {
  await ensureCmsBootstrapData()

  const box = await prisma.box.findFirst({
    where: {
      slug,
      status: ContentStatus.PUBLISHED,
    },
    include: {
      homeOverride: true,
      boxSakes: {
        include: {
          sake: true,
        },
      },
      boxRecipes: {
        include: {
          recipe: {
            include: {
              primaryVideo: true,
            },
          },
        },
      },
      boxVideos: {
        include: {
          video: true,
        },
      },
    },
  })

  return {
    locale,
    box: box ? serializeBox(locale, box as BoxWithRelations) : null,
  }
}

export async function getVideoListData(locale: CmsLocale): Promise<VideoListResponse> {
  await ensureCmsBootstrapData()

  const [featuredVideo, videos, boxVideos] = await Promise.all([
    prisma.videoContent.findFirst({
      where: {
        status: ContentStatus.PUBLISHED,
        visibility: VideoVisibility.PUBLIC,
        isFeatured: true,
      },
      orderBy: [{ sortOrder: 'asc' }, { publishedAt: 'desc' }],
    }),
    prisma.videoContent.findMany({
      where: {
        status: ContentStatus.PUBLISHED,
        visibility: VideoVisibility.PUBLIC,
      },
      orderBy: [{ sortOrder: 'asc' }, { publishedAt: 'desc' }],
    }),
    prisma.boxVideo.findMany({
      include: {
        box: true,
      },
    }),
  ])

  const relatedMap = new Map<string, { slug: string; titleJa: string; titleZhCn: string | null }>()
  for (const item of boxVideos) {
    if (!relatedMap.has(item.videoId)) {
      relatedMap.set(item.videoId, {
        slug: item.box.slug,
        titleJa: item.box.titleJa,
        titleZhCn: item.box.titleZhCn,
      })
    }
  }

  return {
    locale,
    featuredVideo: featuredVideo
      ? serializeVideo(
          locale,
          featuredVideo,
          relatedMap.has(featuredVideo.id)
            ? {
                slug: relatedMap.get(featuredVideo.id)!.slug,
                title: pickLocalizedText(locale, relatedMap.get(featuredVideo.id)!.titleJa, relatedMap.get(featuredVideo.id)!.titleZhCn),
              }
            : null,
        )
      : null,
    items: videos.map((video) =>
      serializeVideo(
        locale,
        video,
        relatedMap.has(video.id)
          ? {
              slug: relatedMap.get(video.id)!.slug,
              title: pickLocalizedText(locale, relatedMap.get(video.id)!.titleJa, relatedMap.get(video.id)!.titleZhCn),
            }
          : null,
      ),
    ),
  }
}

export async function getVideoDetailData(locale: CmsLocale, slug: string): Promise<VideoDetailResponse> {
  await ensureCmsBootstrapData()

  const video = await prisma.videoContent.findFirst({
    where: {
      slug,
      status: ContentStatus.PUBLISHED,
      visibility: VideoVisibility.PUBLIC,
    },
  })

  if (!video) {
    return {
      locale,
      video: null,
      recipes: [],
    }
  }

  const [relatedBox, recipes] = await Promise.all([
    prisma.boxVideo.findFirst({
      where: {
        videoId: video.id,
      },
      include: {
        box: true,
      },
      orderBy: [{ isPrimary: 'desc' }, { sortOrder: 'asc' }],
    }),
    prisma.recipeCard.findMany({
      where: {
        primaryVideoId: video.id,
        status: ContentStatus.PUBLISHED,
      },
      include: {
        primaryVideo: true,
      },
      orderBy: {
        updatedAt: 'desc',
      },
    }),
  ])

  return {
    locale,
    video: serializeVideo(
      locale,
      video,
      relatedBox
        ? {
            slug: relatedBox.box.slug,
            title: pickLocalizedText(locale, relatedBox.box.titleJa, relatedBox.box.titleZhCn),
          }
        : null,
    ),
    recipes: recipes.map((recipe) => serializeRecipe(locale, recipe)),
  }
}

function serializeServicePage(locale: CmsLocale, page: ServicePageContent): ServicePageResponse['page'] {
  return {
    hero: {
      kicker: pickLocalizedText(locale, page.heroKickerJa, page.heroKickerZhCn),
      title: pickLocalizedText(locale, page.heroTitleJa, page.heroTitleZhCn),
      subtitle: pickLocalizedNullableText(locale, page.heroSubtitleJa, page.heroSubtitleZhCn),
      imageUrl: page.heroImageUrl,
    },
    shortIntro: pickLocalizedText(locale, page.shortIntroJa, page.shortIntroZhCn),
    composition: {
      title: pickLocalizedText(locale, page.compositionTitleJa, page.compositionTitleZhCn),
      lead: pickLocalizedNullableText(locale, page.compositionLeadJa, page.compositionLeadZhCn),
      items: parseLocalizedItems(page.compositionItems, locale),
    },
    flow: {
      title: pickLocalizedText(locale, page.flowTitleJa, page.flowTitleZhCn),
      lead: pickLocalizedNullableText(locale, page.flowLeadJa, page.flowLeadZhCn),
      steps: parseLocalizedSteps(page.flowSteps, locale),
    },
    mechanism: {
      title: pickLocalizedText(locale, page.mechanismTitleJa, page.mechanismTitleZhCn),
      lead: pickLocalizedNullableText(locale, page.mechanismLeadJa, page.mechanismLeadZhCn),
      items: parseLocalizedItems(page.mechanismItems, locale),
    },
    cta: {
      title: pickLocalizedNullableText(locale, page.ctaTitleJa, page.ctaTitleZhCn),
      description: pickLocalizedNullableText(locale, page.ctaDescriptionJa, page.ctaDescriptionZhCn),
      primaryLabel: pickLocalizedNullableText(locale, page.primaryCtaLabelJa, page.primaryCtaLabelZhCn),
      primaryHref: page.primaryCtaHref,
      secondaryLabel: pickLocalizedNullableText(locale, page.secondaryCtaLabelJa, page.secondaryCtaLabelZhCn),
      secondaryHref: page.secondaryCtaHref,
    },
  }
}

export async function getServicePageData(locale: CmsLocale): Promise<ServicePageResponse> {
  await ensureCmsBootstrapData()

  const page = await prisma.servicePageContent.findFirst({
    where: { status: ContentStatus.PUBLISHED },
    orderBy: { updatedAt: 'desc' },
  })

  return {
    locale,
    page: page ? serializeServicePage(locale, page) : null,
  }
}

function sectionFromItems(
  locale: CmsLocale,
  key: string,
  titleJa: string,
  titleZhCn: string | null,
  leadJa: string | null,
  leadZhCn: string | null,
  items: unknown,
) {
  return {
    key,
    title: pickLocalizedText(locale, titleJa, titleZhCn),
    lead: pickLocalizedNullableText(locale, leadJa, leadZhCn),
    items: parseLocalizedItems(items, locale),
  }
}

function serializeExperiencePage(locale: CmsLocale, page: ExperiencePageContent): ExperiencePageResponse['page'] {
  return {
    hero: {
      kicker: pickLocalizedText(locale, page.heroKickerJa, page.heroKickerZhCn),
      title: pickLocalizedText(locale, page.heroTitleJa, page.heroTitleZhCn),
      subtitle: pickLocalizedNullableText(locale, page.heroSubtitleJa, page.heroSubtitleZhCn),
      imageUrl: page.heroImageUrl,
    },
    shortIntro: pickLocalizedText(locale, page.shortIntroJa, page.shortIntroZhCn),
    sections: [
      sectionFromItems(locale, 'unboxing', page.unboxingTitleJa, page.unboxingTitleZhCn, page.unboxingLeadJa, page.unboxingLeadZhCn, page.unboxingItems),
      sectionFromItems(locale, 'recipe-card', page.recipeCardTitleJa, page.recipeCardTitleZhCn, page.recipeCardLeadJa, page.recipeCardLeadZhCn, page.recipeCardItems),
      sectionFromItems(locale, 'video-link', page.videoLinkTitleJa, page.videoLinkTitleZhCn, page.videoLinkLeadJa, page.videoLinkLeadZhCn, page.videoLinkItems),
      sectionFromItems(locale, 'pairing', page.pairingTitleJa, page.pairingTitleZhCn, page.pairingLeadJa, page.pairingLeadZhCn, page.pairingItems),
      sectionFromItems(locale, 'culture', page.cultureTitleJa, page.cultureTitleZhCn, page.cultureLeadJa, page.cultureLeadZhCn, page.cultureItems),
    ],
    cta: {
      title: pickLocalizedNullableText(locale, page.ctaTitleJa, page.ctaTitleZhCn),
      description: pickLocalizedNullableText(locale, page.ctaDescriptionJa, page.ctaDescriptionZhCn),
      primaryLabel: pickLocalizedNullableText(locale, page.primaryCtaLabelJa, page.primaryCtaLabelZhCn),
      primaryHref: page.primaryCtaHref,
      secondaryLabel: pickLocalizedNullableText(locale, page.secondaryCtaLabelJa, page.secondaryCtaLabelZhCn),
      secondaryHref: page.secondaryCtaHref,
    },
  }
}

export async function getExperiencePageData(locale: CmsLocale): Promise<ExperiencePageResponse> {
  await ensureCmsBootstrapData()

  const page = await prisma.experiencePageContent.findFirst({
    where: { status: ContentStatus.PUBLISHED },
    orderBy: { updatedAt: 'desc' },
  })

  return {
    locale,
    page: page ? serializeExperiencePage(locale, page) : null,
  }
}

function serializeVideoPageSettings(locale: CmsLocale, settings: VideoPageSettings): VideosPageResponse['settings'] {
  return {
    hero: {
      kicker: pickLocalizedText(locale, settings.heroKickerJa, settings.heroKickerZhCn),
      title: pickLocalizedText(locale, settings.heroTitleJa, settings.heroTitleZhCn),
      description: pickLocalizedText(locale, settings.heroDescriptionJa, settings.heroDescriptionZhCn),
    },
    featuredSectionTitle: pickLocalizedNullableText(locale, settings.featuredSectionTitleJa, settings.featuredSectionTitleZhCn),
    featuredSectionDescription: pickLocalizedNullableText(locale, settings.featuredSectionDescriptionJa, settings.featuredSectionDescriptionZhCn),
    listSectionTitle: pickLocalizedNullableText(locale, settings.listSectionTitleJa, settings.listSectionTitleZhCn),
    listSectionDescription: pickLocalizedNullableText(locale, settings.listSectionDescriptionJa, settings.listSectionDescriptionZhCn),
    recipeSectionTitle: pickLocalizedNullableText(locale, settings.recipeSectionTitleJa, settings.recipeSectionTitleZhCn),
    recipeSectionDescription: pickLocalizedNullableText(locale, settings.recipeSectionDescriptionJa, settings.recipeSectionDescriptionZhCn),
    bottomPrimaryCtaLabel: pickLocalizedNullableText(locale, settings.bottomPrimaryCtaLabelJa, settings.bottomPrimaryCtaLabelZhCn),
    bottomPrimaryCtaHref: settings.bottomPrimaryCtaHref,
    bottomSecondaryCtaLabel: pickLocalizedNullableText(locale, settings.bottomSecondaryCtaLabelJa, settings.bottomSecondaryCtaLabelZhCn),
    bottomSecondaryCtaHref: settings.bottomSecondaryCtaHref,
  }
}

export async function getVideosPageData(locale: CmsLocale): Promise<VideosPageResponse> {
  await ensureCmsBootstrapData()

  const settings = await prisma.videoPageSettings.findFirst({
    where: { status: ContentStatus.PUBLISHED },
    include: {
      featuredVideo: true,
      featuredItems: {
        include: { video: true },
        orderBy: { sortOrder: 'asc' },
      },
    },
    orderBy: { updatedAt: 'desc' },
  })

  const fallbackFeaturedVideo = await prisma.videoContent.findFirst({
    where: {
      status: ContentStatus.PUBLISHED,
      visibility: VideoVisibility.PUBLIC,
      isFeatured: true,
    },
    orderBy: [{ sortOrder: 'asc' }, { publishedAt: 'desc' }],
  })

  const featuredVideo =
    settings?.featuredVideo && settings.featuredVideo.status === ContentStatus.PUBLISHED && settings.featuredVideo.visibility === VideoVisibility.PUBLIC
      ? settings.featuredVideo
      : fallbackFeaturedVideo

  return {
    locale,
    settings: settings ? serializeVideoPageSettings(locale, settings) : null,
    featuredVideo: featuredVideo ? serializeVideo(locale, featuredVideo) : null,
    secondaryFeaturedVideos:
      settings?.featuredItems
        .map((item) => item.video)
        .filter((video) => video.status === ContentStatus.PUBLISHED && video.visibility === VideoVisibility.PUBLIC && video.id !== featuredVideo?.id)
        .map((video) => serializeVideo(locale, video)) ?? [],
  }
}

function serializeFaqItem(locale: CmsLocale, item: FaqItem): FaqItemSummary {
  return {
    id: item.id,
    question: pickLocalizedText(locale, item.questionJa, item.questionZhCn),
    answer: pickLocalizedText(locale, item.answerJa, item.answerZhCn),
    category: item.category,
    featured: item.featured,
    showOnHome: item.showOnHome,
  }
}

function serializeFaqPage(locale: CmsLocale, page: FaqPageContent): FaqPageResponse['page'] {
  return {
    hero: {
      kicker: pickLocalizedText(locale, page.heroKickerJa, page.heroKickerZhCn),
      title: pickLocalizedText(locale, page.heroTitleJa, page.heroTitleZhCn),
      description: pickLocalizedNullableText(locale, page.heroDescriptionJa, page.heroDescriptionZhCn),
    },
    categoryNavTitle: pickLocalizedNullableText(locale, page.categoryNavTitleJa, page.categoryNavTitleZhCn),
    listTitle: pickLocalizedNullableText(locale, page.listTitleJa, page.listTitleZhCn),
    listDescription: pickLocalizedNullableText(locale, page.listDescriptionJa, page.listDescriptionZhCn),
    homeSectionKicker: pickLocalizedNullableText(locale, page.homeSectionKickerJa, page.homeSectionKickerZhCn),
    homeSectionTitle: pickLocalizedNullableText(locale, page.homeSectionTitleJa, page.homeSectionTitleZhCn),
    homeSectionDescription: pickLocalizedNullableText(locale, page.homeSectionDescriptionJa, page.homeSectionDescriptionZhCn),
  }
}

export async function getFaqPageData(locale: CmsLocale, homeOnly = false): Promise<FaqPageResponse> {
  await ensureCmsBootstrapData()

  const [page, items] = await Promise.all([
    prisma.faqPageContent.findFirst({
      where: { status: ContentStatus.PUBLISHED },
      orderBy: { updatedAt: 'desc' },
    }),
    prisma.faqItem.findMany({
      where: {
        status: ContentStatus.PUBLISHED,
        ...(homeOnly ? { OR: [{ showOnHome: true }, { featured: true }] } : {}),
      },
      orderBy: [{ sortOrder: 'asc' }, { updatedAt: 'desc' }],
      take: homeOnly ? 4 : undefined,
    }),
  ])

  const serializedItems = items.map((item) => serializeFaqItem(locale, item))

  return {
    locale,
    page: page ? serializeFaqPage(locale, page) : null,
    categories: Array.from(new Set(serializedItems.map((item) => item.category))),
    items: serializedItems,
  }
}

export async function recordVideoPlay(videoId: string) {
  await prisma.videoPlayStat.upsert({
    where: { videoId },
    create: {
      videoId,
      playCount: 1,
      lastPlayedAt: new Date(),
    },
    update: {
      playCount: {
        increment: 1,
      },
      lastPlayedAt: new Date(),
    },
  })
}
