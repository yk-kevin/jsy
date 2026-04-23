# Homepage Client-Ready Asset Brief

## Goal
The next homepage pass should feel like the client's intended finished product, not an internal placeholder.

The visual direction is:
- Japanese
- restrained
- warm
- premium gift service
- sake / regional cuisine / food culture centered
- editorial, not SaaS
- believable as a subscription gift box service

## Minimum Asset Set For A Client Preview
If time is limited, prepare these assets first. These are enough for Codex to replace the rough visual layer and make the homepage feel client-facing.

```text
public/assets/home/
  brand/
    logo-mark.svg
    logo-horizontal.svg
  hero/
    hero-main.webp
    hero-video-thumbnail.webp
  box/
    box-sake.webp
    box-food.webp
    box-recipe-card.webp
    box-story-card.webp
```

## What Each Asset Should Look Like
### `hero/hero-main.webp`
This is the most important asset.

It should look like a finished campaign visual, not a stock placeholder.

Composition:
- Open gift box on a warm table
- Sake bottle visible and elegant
- Recipe card or monthly theme card visible
- Regional dish / plated food visible
- A tablet or video thumbnail can appear, but it should not dominate
- Natural Japanese interior / washi / wood / ceramic feeling

Mood:
- Calm morning or soft afternoon light
- Premium but approachable
- Giftable and seasonal
- Not luxury cosmetics
- Not corporate SaaS
- Not generic e-commerce

Suggested size:
- 1600 x 900 px
- `webp`

### `hero/hero-video-thumbnail.webp`
This should make the video-linked experience feel real.

Composition:
- Close-up cooking or plating scene
- Hands preparing a Japanese regional dish is ideal
- Sake cup or bottle can be in the background
- Should look like a YouTube cooking / recipe thumbnail, but tasteful

Suggested size:
- 1280 x 720 px
- `webp`

### `box/box-sake.webp`
Bottle or sake detail.

Good examples:
- Sake bottle with cup on ceramic / wood surface
- Label visible but not necessarily final brand
- Warm natural light

Avoid:
- Bar / nightclub lighting
- Western wine cellar mood
- Overly glossy luxury ad

Suggested size:
- 800 x 600 px
- `webp`

### `box/box-food.webp`
Regional food or paired dish.

Good examples:
- Japanese dish on ceramic plate
- Seasonal garnish
- Warm table setting
- Fits sake pairing

Avoid:
- Generic sushi stock image
- Fast food / izakaya chaos
- Overly dark restaurant photo

Suggested size:
- 800 x 600 px
- `webp`

### `box/box-recipe-card.webp`
Recipe card mockup.

Good examples:
- Japanese recipe card on washi-like paper
- Clean layout, small dish photo, QR visual
- Premium editorial feeling

Important:
- Japanese text is preferred.
- QR can be visual-only, but should not pretend to be functional unless it is real.

Suggested size:
- 800 x 600 px
- `webp`

### `box/box-story-card.webp`
Region / brewery story insert.

Good examples:
- Map card
- Brewery story card
- Monthly theme card
- Regional culture editorial card

Suggested size:
- 800 x 600 px
- `webp`

### `brand/logo-mark.svg`
Used in the header circular seal.

It should work at small size.

Good examples:
- Sake / rice / region inspired seal
- Minimal Japanese mark
- One-color or two-color SVG

### `brand/logo-horizontal.svg`
Used if replacing the current text logo.

It should include the Japanese service name if available.

## Optional But High Impact
```text
public/assets/home/
  hero/
    hero-sake-bottle.webp
    hero-giftbox-open.webp
    hero-recipe-card.webp
    hero-dish.webp
  cta/
    member-cta-background.webp
```

These allow a more layered hero implementation, but `hero-main.webp` is enough for the next replacement pass.

## Asset Quality Bar
Do not use assets that feel:
- generic
- random
- low-resolution
- AI-distorted
- too glossy
- too dark
- too Western wine brand
- too SaaS / dashboard-like
- obviously unrelated to sake, food, or gifting

Prefer assets that feel:
- quiet
- warm
- tactile
- Japanese
- seasonal
- editorial
- gift-ready
- food-culture focused

## If Using AI-Generated Images
Use the same art direction across all images.

Prompt direction:

```text
Japanese premium sake gift box subscription service, open gift box on warm wooden table, sake bottle, ceramic sake cup, regional Japanese dish, recipe card with QR code, soft natural light, washi paper texture, calm editorial product photography, restrained beige and gold palette, premium but approachable, no people faces, no English text, no Chinese text, high-end Japanese food culture, realistic photography
```

Negative direction:

```text
SaaS dashboard, neon, purple gradient, luxury perfume ad, western wine cellar, generic sushi stock photo, distorted text, unreadable hands, deformed bottle, fake brand clutter, busy background, harsh contrast
```

## How Codex Should Replace After Assets Are Added
After assets are placed under `public/assets/home/`, Codex should:
1. Scan the folder and confirm which required files exist.
2. Replace CSS placeholder visuals with real images.
3. Keep Japanese HTML copy as text, not baked into images.
4. Run `npm run build`.
5. Smoke test `/`.
6. Report missing files and remaining visual risks.

