import type { Locale } from '@/lib/site'

export type CmsLocale = Locale

export type LocalizedStat = {
  value: string
  label: string
}

export type HomeHero = {
  kicker: string
  title: string
  description: string
  primaryCtaLabel: string
  primaryCtaHref: string
  secondaryCtaLabel: string
  secondaryCtaHref: string
  notice: string
  stats: LocalizedStat[]
}

export type NewsCard = {
  id: string
  slug: string
  title: string
  summary: string
  category: string
  coverImageUrl: string | null
  publishedAt: string | null
}

export type ConceptBulletContent = {
  title: string
  body: string | null
}

export type ConceptContent = {
  id: string
  internalName: string
  title: string
  subtitle: string | null
  body: string
  imageUrl: string | null
  bullets: ConceptBulletContent[]
  ctaLabel: string | null
  ctaLink: string | null
}

export type SakeSummary = {
  id: string
  slug: string
  name: string
  breweryName: string | null
  regionName: string | null
  typeLabel: string | null
  flavorNotes: string | null
  pairingNotes: string | null
  description: string
  imageUrl: string | null
  isPrimary?: boolean
}

export type RecipeSummary = {
  id: string
  slug: string
  title: string
  summary: string
  description: string
  coverImageUrl: string | null
  dishName: string | null
  regionName: string | null
  qrLabel: string | null
  primaryVideoSlug: string | null
  primaryVideoTitle: string | null
}

export type VideoSummary = {
  id: string
  slug: string
  title: string
  summary: string
  body: string
  youtubeUrl: string
  youtubeVideoId: string
  thumbnailUrl: string | null
  ctaLabel: string | null
  ctaHref: string | null
  pairingNotes: string | null
  storyTheme: string | null
  qrGuidance: string | null
  isFeatured: boolean
  publishedAt: string | null
  relatedBox: {
    slug: string
    title: string
  } | null
}

export type BoxSummary = {
  id: string
  slug: string
  title: string
  shortTitle: string | null
  issueLabel: string | null
  themeLabel: string | null
  summary: string
  description: string
  coverImageUrl: string | null
  heroImageUrl: string | null
  regionName: string | null
  availableFrom: string | null
  availableTo: string | null
  homeBadge: string | null
  homeTitle: string | null
  homeSubtitle: string | null
  homeSummary: string | null
  primaryCtaLabel: string | null
  primaryCtaLink: string | null
  secondaryCtaLabel: string | null
  secondaryCtaLink: string | null
  sakes: SakeSummary[]
  recipes: RecipeSummary[]
  videos: VideoSummary[]
}

export type HomePageResponse = {
  locale: CmsLocale
  hero: HomeHero
  concept: ConceptContent | null
  featuredBox: BoxSummary | null
  featuredVideo: {
    kicker: string | null
    title: string | null
    description: string | null
    ctaLabel: string | null
    ctaHref: string | null
    video: VideoSummary | null
  }
  news: NewsCard[]
  recommendedBoxes: BoxSummary[]
  finalCta: {
    kicker: string | null
    title: string | null
    description: string | null
    primaryCtaLabel: string | null
    primaryCtaHref: string | null
    secondaryCtaLabel: string | null
    secondaryCtaHref: string | null
  }
  faq: {
    kicker: string | null
    title: string | null
    description: string | null
    items: FaqItemSummary[]
  }
}

export type BoxDetailResponse = {
  locale: CmsLocale
  box: BoxSummary | null
}

export type VideoListResponse = {
  locale: CmsLocale
  featuredVideo: VideoSummary | null
  items: VideoSummary[]
}

export type VideoDetailResponse = {
  locale: CmsLocale
  video: VideoSummary | null
  recipes: RecipeSummary[]
}

export type LocalizedContentItem = {
  label: string
  title: string
  summary: string | null
  imageUrl: string | null
}

export type LocalizedContentStep = {
  step: string
  title: string
  summary: string | null
  imageUrl: string | null
}

export type ServicePageResponse = {
  locale: CmsLocale
  page: {
    hero: {
      kicker: string
      title: string
      subtitle: string | null
      imageUrl: string | null
    }
    shortIntro: string
    composition: {
      title: string
      lead: string | null
      items: LocalizedContentItem[]
    }
    flow: {
      title: string
      lead: string | null
      steps: LocalizedContentStep[]
    }
    mechanism: {
      title: string
      lead: string | null
      items: LocalizedContentItem[]
    }
    cta: {
      title: string | null
      description: string | null
      primaryLabel: string | null
      primaryHref: string | null
      secondaryLabel: string | null
      secondaryHref: string | null
    }
  } | null
}

export type ExperiencePageResponse = {
  locale: CmsLocale
  page: {
    hero: {
      kicker: string
      title: string
      subtitle: string | null
      imageUrl: string | null
    }
    shortIntro: string
    sections: Array<{
      key: string
      title: string
      lead: string | null
      items: LocalizedContentItem[]
    }>
    cta: {
      title: string | null
      description: string | null
      primaryLabel: string | null
      primaryHref: string | null
      secondaryLabel: string | null
      secondaryHref: string | null
    }
  } | null
}

export type VideosPageResponse = {
  locale: CmsLocale
  settings: {
    hero: {
      kicker: string
      title: string
      description: string
    }
    featuredSectionTitle: string | null
    featuredSectionDescription: string | null
    listSectionTitle: string | null
    listSectionDescription: string | null
    recipeSectionTitle: string | null
    recipeSectionDescription: string | null
    bottomPrimaryCtaLabel: string | null
    bottomPrimaryCtaHref: string | null
    bottomSecondaryCtaLabel: string | null
    bottomSecondaryCtaHref: string | null
  } | null
  featuredVideo: VideoSummary | null
  secondaryFeaturedVideos: VideoSummary[]
}

export type FaqItemSummary = {
  id: string
  question: string
  answer: string
  category: string
  featured: boolean
  showOnHome: boolean
}

export type FaqPageResponse = {
  locale: CmsLocale
  page: {
    hero: {
      kicker: string
      title: string
      description: string | null
    }
    categoryNavTitle: string | null
    listTitle: string | null
    listDescription: string | null
    homeSectionKicker: string | null
    homeSectionTitle: string | null
    homeSectionDescription: string | null
  } | null
  categories: string[]
  items: FaqItemSummary[]
}
