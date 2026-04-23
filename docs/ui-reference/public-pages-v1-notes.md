# Public Pages V1 Visual Notes

## Scope
This note records the first visual pass for the public content pages:

- `app/service/page.tsx`
- `app/experience/page.tsx`
- `app/videos/page.tsx`

This work is frontend-only. It does not change backend behavior, Prisma schema, API routes, database state, or authentication.

## Visual Direction
The pages follow the homepage V1 direction:

- Japanese-first, calm, warm, gift-oriented tone
- Washed paper, wood, ceramic, gold-brown, and muted green atmosphere
- Editorial food / sake service feel rather than SaaS dashboard style
- Real preview assets under `public/assets/home/`, while keeping filenames stable for later client asset replacement
- Clear connection between physical gift contents and YouTube / recipe experience

## Page Decisions
### Service Overview
The service page presents:

- the box composition: sake, regional dish, recipe card, and YouTube route
- delivery cadence, skip, and cancellation explanation as non-commerce MVP messaging
- target users and differentiation from generic gift boxes

The hero visual now uses supplied preview assets for sake, regional food, and recipe-card photography.

### Experience Detail
The experience page presents:

- the end-to-end journey from opening the box to tasting at the table
- gift-use scenes such as seasonal greetings, home dining, and corporate gifting
- the connection between recipe cards, QR codes, and video viewing

The visual language prioritizes real still-life photography, paper cards, gift box form, bowl/dish motifs, and a QR-to-video route.

### Video / Recipe Hub
The video page presents:

- YouTube as a continuation of the box experience
- a featured-video placeholder
- four public video theme concepts
- the flow from recipe card QR to YouTube viewing

The page remains public-content oriented and does not introduce member-only behavior in this phase. Video thumbnails currently use replaceable preview imagery.

## Replacement Readiness
Current visuals use first-pass preview assets. When final client assets are ready, replace files in `assets/home/` and sync them into `public/assets/home/` using the same filenames where possible.

- `docs/homepage-client-ready-asset-brief.md`
- `docs/homepage-asset-replacement-guide.md`

Final assets that would improve these pages most:

- service composition photo or rendered gift box visual
- regional dish photos
- recipe card mockups with Japanese layout
- YouTube thumbnails or cooking stills
- brewery / regional story photography

## Verification
The first pass must pass:

```text
npm run build
```

Current local preview should also return `200` for:

```text
/
/service
/experience
/videos
```
