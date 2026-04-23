# CMS Page Extension Notes

## Scope
- Service, Experience, Videos, and FAQ now use CMS-backed content instead of page-local static copy.
- The implementation keeps the fixed-schema page model and does not introduce a generic page builder.
- Videos keep `VideoContent` as the source for video records, while `VideoPageSettings` controls the page header and monthly recommendation slots.

## Public APIs
- `GET /api/pages/service`
- `GET /api/pages/experience`
- `GET /api/videos-page`
- `GET /api/faq`
- `POST /api/videos/play`

All public read APIs return published content only. The play endpoint increments the selected video's site-side play counter and returns only `{ ok: true }` on success.

## Operations CMS
- `/ops/content/service-page`
- `/ops/content/experience-page`
- `/ops/content/video-page-settings`
- `/ops/content/faq`
- `/ops/content/faq-page`

Singleton page resources are edited through the same protected ops CMS area. FAQ items remain list-based so operations can add, archive, sort, and mark items for home display.

## Notes
- JSON fields in singleton editors are intentionally limited to repeatable fixed-module items, such as composition items or flow steps.
- `/videos/[slug]` remains available for deep links, recipe detail context, SEO, and CTA destinations.
