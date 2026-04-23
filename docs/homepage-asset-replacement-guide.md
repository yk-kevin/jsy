# Homepage Asset Replacement Guide

## Purpose
This document records how homepage and first-pass public-page assets are organized, replaced, and verified.

The current client-preview visual layer uses real replacement-ready assets supplied under `assets/home/` and copied into `public/assets/home/` for Next.js delivery.

Scope:
- Homepage Hero
- Homepage feature cards
- Homepage box contents section
- Header brand mark / wordmark
- Member CTA background
- First-pass public visual pages: service, experience, videos

Out of scope:
- Backend behavior
- Prisma models
- API routes
- Payment / subscription billing flows

## Current Implementation
Assets are live in:
- `app/page.tsx`
- `app/service/page.tsx`
- `app/experience/page.tsx`
- `app/videos/page.tsx`
- `components/homepage-visuals.tsx`
- `components/header.tsx`
- `app/globals.css`

The main reusable homepage visual components are:
- `HeroStillLife`
- `FeatureIconMark`
- `BoxItemVisual`

## Source And Public Folders
Use `assets/home/` as the working/source drop folder.

Use `public/assets/home/` as the runtime folder referenced by the website.

When new assets are supplied, keep both folders in sync:

```text
assets/home/
public/assets/home/
```

The website reads from `public/assets/home/` using paths such as:

```tsx
"/assets/home/hero/hero-main.webp"
```

## Current Asset Folder Structure
```text
public/
  assets/
    home/
      hero/
        hero-main.webp
        hero-video-thumbnail.webp
      box/
        box-sake.webp
        box-food.webp
        box-story-card.webp
        box-recipe-card.webp
      brand/
        logo-mark.svg
        logo-horizontal.svg
      cta/
        member-cta-background.webp
```

Keep these filenames stable. If the image content changes later, replace the file in place whenever possible so code changes are not required.

## Asset Replacement Map
| Area | Current file | Code touch point |
| --- | --- | --- |
| Header brand seal | `public/assets/home/brand/logo-mark.svg` | `components/header.tsx` |
| Header horizontal logo | `public/assets/home/brand/logo-horizontal.svg` | `components/header.tsx` |
| Homepage Hero still life | `public/assets/home/hero/hero-main.webp` | `components/homepage-visuals.tsx` |
| Homepage video thumbnail accent | `public/assets/home/hero/hero-video-thumbnail.webp` | `components/homepage-visuals.tsx` |
| Sake box card | `public/assets/home/box/box-sake.webp` | `components/homepage-visuals.tsx` |
| Regional food box card | `public/assets/home/box/box-food.webp` | `components/homepage-visuals.tsx` |
| Regional story card | `public/assets/home/box/box-story-card.webp` | `components/homepage-visuals.tsx` |
| Recipe card / QR card | `public/assets/home/box/box-recipe-card.webp` | `components/homepage-visuals.tsx` |
| Member CTA background | `public/assets/home/cta/member-cta-background.webp` | `app/globals.css` |
| Service page composition | `box-sake.webp`, `box-food.webp`, `box-recipe-card.webp` | `app/service/page.tsx` |
| Experience page visuals | `hero-main.webp`, `box-story-card.webp`, `box-recipe-card.webp` | `app/experience/page.tsx` |
| Video page visuals | `hero-video-thumbnail.webp` | `app/videos/page.tsx` |

## Replacement Workflow
1. Place updated files in `assets/home/` using the same folder structure and filenames.
2. Copy the updated files into `public/assets/home/`.
3. Run `npm run build`.
4. Restart `npm run dev` if a dev server was already running.
5. Check `/`, `/service`, `/experience`, and `/videos` visually on desktop and mobile widths.

PowerShell sync example:

```powershell
Copy-Item -Path .\assets\home\* -Destination .\public\assets\home -Recurse -Force
```

## Image Format Guidance
Preferred formats:
- `webp` for photos and rendered mockups
- `svg` for logo marks, seals, line icons, and simple illustrations
- `png` only when transparency is needed and SVG is not practical

Recommended quality:
- Photos: export as `webp`, quality 78 to 86
- Large hero composite: ideally under 500 KB for production
- Small cards: ideally under 180 KB each for production
- Logo SVG: keep paths simple and avoid embedded raster images when possible

The current preview assets are intentionally high quality and larger than the final production target. Before production, create optimized variants if page weight becomes a concern.

## Suggested Asset Specs
### Hero Main Visual
- Recommended size: 1600 x 900 px
- Mobile-safe focal point: center-right
- Content: sake bottle, gift box, recipe card, regional food, video thumbnail / tablet
- Avoid placing important text inside the image
- Leave calm negative space if it may be used as a wide hero background

### Box Contents Images
- Recommended size: 800 x 600 px each
- Same lighting and color temperature across all four images
- Use warm natural light, beige / wood / washi texture background
- Avoid busy backgrounds

### Recipe Card Image
- Recommended size: 900 x 1200 px
- Text should be Japanese-first and believable
- QR visual can be present, but do not use a fake QR that claims to be functional unless it links to an actual URL

### Video Thumbnail
- Recommended size: 1280 x 720 px
- Include a cooking moment or plated dish
- A subtle play cue is acceptable if the destination is a real video route or YouTube URL

### Brand Mark
- SVG preferred
- Should work at 48 x 48 px
- Prepare both color and single-color versions if possible before production

## Copy / Localization Notes
Default public copy must remain Japanese.

Chinese `zh-CN` copy is only for internal testing. If image assets contain text, prepare Japanese text first. Do not ship Chinese text inside public default images.

## Accessibility Checklist
Before accepting a replacement:
- Important information is not image-only.
- Decorative images use empty alt text or `aria-hidden="true"`.
- Product / service explanatory images have Japanese alt text.
- CTA text remains HTML text, not flattened into an image.
- Color contrast remains readable after adding real photos.

## Visual QA Checklist
After replacing assets, verify:
- `npm run build` passes.
- Homepage loads at `/`.
- Public visual pages load at `/service`, `/experience`, and `/videos`.
- Mobile hero does not crop the main product awkwardly.
- Header logo is readable on desktop and mobile.
- CTA buttons remain visually dominant.
- Images do not introduce a SaaS / dashboard feeling.
- The page still feels calm, Japanese, warm, and gift-oriented.

## Current Production Hardening Notes
The current assets are suitable for first client preview, but before production we should still confirm:
- Final brand logo files from the client
- Final product photography rights and usage permission
- Real YouTube thumbnail / channel URL
- Final recipe card design and QR destination
- Optimized image export sizes for mobile performance
