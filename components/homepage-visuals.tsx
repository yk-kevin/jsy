import Image from 'next/image'

export type FeatureIcon = 'sake' | 'recipe' | 'video'

const boxVisuals = [
  {
    src: '/assets/home/box/box-sake.webp',
    alt: '日本酒のボトルと酒器',
  },
  {
    src: '/assets/home/box/box-food.webp',
    alt: '日本酒に合わせる郷土料理',
  },
  {
    src: '/assets/home/box/box-story-card.webp',
    alt: '地域の物語を伝えるカード',
  },
  {
    src: '/assets/home/box/box-recipe-card.webp',
    alt: 'QRコード付きのレシピカード',
  },
]

export function FeatureIconMark({ type }: { type: FeatureIcon }) {
  if (type === 'video') {
    return (
      <span className="home-feature-video-thumb" aria-hidden="true">
        <Image src="/assets/home/hero/hero-video-thumbnail.webp" alt="" fill sizes="96px" />
        <span>▶</span>
      </span>
    )
  }

  return (
    <span className={`home-icon home-icon-${type}`} aria-hidden="true">
      <span />
    </span>
  )
}

export function HeroStillLife({ caption, region, videoLabel }: { caption: string; region: string; videoLabel: string }) {
  return (
    <figure className="hero-still-life hero-still-life-image">
      <Image
        src="/assets/home/hero/hero-main.webp"
        alt="日本酒、郷土料理、レシピカード、動画体験を含むギフトボックス"
        fill
        priority
        sizes="(min-width: 1024px) 58vw, 100vw"
        className="hero-main-image"
      />
      <figcaption className="hero-caption-card">
        <span>{caption}</span>
        <strong>{region}</strong>
        <em>{videoLabel}</em>
      </figcaption>
    </figure>
  )
}

export function BoxItemVisual({ index }: { index: number }) {
  const visual = boxVisuals[index] ?? boxVisuals[0]

  return (
    <div className="box-visual box-visual-image">
      <Image src={visual.src} alt={visual.alt} fill sizes="(min-width: 768px) 25vw, 100vw" />
    </div>
  )
}
