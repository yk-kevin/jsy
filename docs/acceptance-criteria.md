# Acceptance Criteria

## Phase 0
- The team can distinguish confirmed requirements, inferred assumptions, and unresolved questions from the client brief.
- The team can present a proposed sitemap, page list, and MVP feature boundary based on the client brief.
- The team can explain why video and recipe content are part of the product experience, not only supporting media.
- The team can explain how YouTube/video content supports discovery and conversion in the proposed IA.
- The team can present at least one recommended phased rollout option and one higher-scope alternative for discussion.
- The team can present an initial schedule proposal aligned with the agreed MVP scope.
- The team can identify key delivery dependencies such as content assets, video inventory, notification destination, and newsletter tooling.
- Open product decisions are recorded explicitly instead of being silently assumed.

## Phase 1
- Visitor can understand the service concept within the first screen and first two sections.
- Visitor can navigate to a clear service explanation page.
- Visitor can find a video/recipe-related page without searching.
- Visitor can open a box detail page that explains how the box, recipe card, QR flow, and video content connect.
- Visitor can understand delivery cadence and the MVP explanation of skip / cancellation without reaching commerce pages.
- The Phase 1 site can be deployed to a Kubernetes test namespace with a dedicated Deployment, Service, and Ingress manifest.
- Environment-specific secrets for database and newsletter integrations are injected at deploy time and are not committed to the repository.
- Visitor can submit the contact form successfully with field validation.
- Contact submission triggers an operations notification hook without blocking the saved inquiry from appearing in operations.
- Operations team can review saved inquiry submissions in a protected internal screen and update basic handling status.
- Visitor can submit a newsletter email successfully.
- Newsletter signup supports double opt-in and preserves consent logging fields needed for provider integration.
- Newsletter signup sends a confirmation email through a replaceable delivery abstraction, with development-safe logging support.
- Operations team can review newsletter subscribers and member registrations from a protected internal screen and export CSV for manual follow-up.
- Operations team can access a protected CMS area under `/ops/content` without introducing a separate CMS account system.
- Operations team can create and edit News, Concepts, Boxes, Sakes, Recipe Cards, and Videos in the CMS area.
- Operations team can configure homepage Concept points with distinct titles and descriptions instead of repeating the main concept body.
- Operations team can configure homepage hero copy, featured concept, featured box, featured video, featured news, and recommended boxes from Home Settings.
- Operations team can associate a Box with one or more Sakes, Recipe Cards, and Videos and mark primary items where required.
- Recipe Cards can point to a primary Video so QR guidance resolves to a stable site-owned video detail page.
- Visitor can reach SNS outbound links and social share entry points from appropriate pages.
- Site is usable on mobile viewport widths.
- Metadata exists for core public pages.
- Homepage, service, experience, and video pages can be reviewed as first-pass client-facing visual pages using replaceable preview assets.
- Homepage presents production-site signals including news, monthly theme, box contents, usage flow, gift scenes, operations notes, newsletter capture, and alcohol notice.
- Homepage uses Japanese-first copy and real visual assets above the fold instead of proposal-style placeholder blocks.
- Homepage, `/experience`, `/videos`, `/videos/[slug]`, and `/boxes/[slug]` read from the same CMS-backed content graph rather than separate hardcoded copy blocks.
- Draft or archived CMS records are not exposed through public APIs or public pages.
- Operations team can edit singleton CMS records for Service Page, Experience Page, Video Page Settings, and FAQ Page from `/ops/content`.
- Operations team can create and edit FAQ items with category, status, sort order, featured, and home-display controls.
- Public APIs expose published-only content for `/api/pages/service`, `/api/pages/experience`, `/api/videos-page`, and `/api/faq`.
- `/service`, `/experience`, and `/faq` render page content from the CMS page APIs instead of static page-local copy.
- `/videos` reads both page settings and video records, defaults to the monthly featured video, supports in-page YouTube playback, and keeps `/videos/[slug]` as the detail route.
- `/api/videos/play` records a site-side play event by incrementing the selected video's play statistics.
- Homepage FAQ summary is sourced from FAQ items marked as featured or show-on-home.

## Phase 2
- User can register with email/password and optional profile fields.
- Duplicate email registration is rejected with a clear message.
- User can log in and reach My Page.
- Non-authenticated users cannot access My Page.
