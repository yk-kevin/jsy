# Homepage V1 Asset Drop Folder

Put homepage replacement assets in this folder using the exact filenames below.

After assets are added, Codex should scan `public/assets/home/` and replace the current CSS placeholder visuals in:
- `components/homepage-visuals.tsx`
- `components/header.tsx`
- `app/globals.css`

## Required For Client Preview
These are the minimum assets needed before showing the homepage to the client.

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

## Strongly Recommended
These will noticeably improve quality, but the homepage can still be replaced without them.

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

## File Specs
### `brand/logo-mark.svg`
- Square logo / seal.
- Used in the header circular mark.
- SVG preferred.
- Must remain readable at 48 x 48 px.

### `brand/logo-horizontal.svg`
- Horizontal logo lockup.
- Used if we replace the text brand in the header.
- SVG preferred.
- Should include Japanese brand name if available.

### `hero/hero-main.webp`
- Most important asset.
- Recommended size: 1600 x 900 px.
- Use as the main hero visual.
- Should include a premium still-life composition: sake bottle, open gift box, recipe card, regional food, table setting.
- Leave enough quiet space so it does not feel crowded on desktop and mobile.
- Avoid Chinese or English text inside the image.

### `hero/hero-video-thumbnail.webp`
- Recommended size: 1280 x 720 px.
- Used for the video / tablet area.
- Should show cooking, plating, or a close-up of the paired dish.
- If it has a play button, make sure it looks like a video thumbnail, not a real player UI unless the link is real.

### `box/box-sake.webp`
- Recommended size: 800 x 600 px.
- Bottle or sake detail.
- Warm natural light, premium but not flashy.

### `box/box-food.webp`
- Recommended size: 800 x 600 px.
- Regional food / plated dish.
- Should feel compatible with sake pairing.

### `box/box-recipe-card.webp`
- Recommended size: 800 x 600 px.
- Recipe card mockup.
- Japanese text preferred.
- QR can be visual-only, but do not use a fake QR that claims to work.

### `box/box-story-card.webp`
- Recommended size: 800 x 600 px.
- Region story card, map card, brewery story card, or editorial insert.
- Japanese text preferred.

### `cta/member-cta-background.webp`
- Recommended size: 1600 x 500 px.
- Used behind the member CTA panel.
- Regional landscape, calm table scene, or subtle sake / food lifestyle photo.
- Must work under a dark overlay.

## Quality Direction
- Japanese, restrained, warm, premium gift feeling.
- Beige / washi / wood / ceramic / natural light.
- Avoid SaaS dashboard visuals.
- Avoid overly commercial stock-photo smiles.
- Avoid heavy neon, purple, black tech gradients, or luxury cosmetics style.
- Images should look like one brand set: similar lighting, warmth, and crop style.

## Replacement Order
1. Replace `hero/hero-main.webp`.
2. Replace `box/*.webp`.
3. Replace `hero/hero-video-thumbnail.webp`.
4. Replace logo assets if available.
5. Replace `cta/member-cta-background.webp` if available.

## Acceptance Check
After replacement:
- `npm run build` must pass.
- `/` must load with 200 status.
- Mobile hero must not crop the main gift box or bottle awkwardly.
- Default visible text remains Japanese.
- The page should feel like a client-facing first design, not an internal placeholder.
