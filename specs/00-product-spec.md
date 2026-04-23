# Product Spec

## Project
ギフトボックスサービス サービスサイト制作

## 1. Background
Client operates an online subscription-style gift box service and wants a new service website to support business expansion.

The offering combines:
- 日本酒
- 日本酒に合う料理のレシピカード
- 各地域の郷土料理
- レシピカード掲載の QR / YouTube 動画による体験導線

This is not just a brochure site. It is a **content-driven subscription service site** designed to explain value, create trust, capture leads, and establish a foundation for member operations.

## 2. Product Goal
Build a Japan-market service site that:
1. clearly explains the value of the subscription gift box,
2. uses video and recipe content as a key conversion mechanism,
3. captures inquiry, registration, and newsletter leads,
4. leaves room for future expansion into deeper member functions and subscription commerce.

## 3. Target Users
### Primary
- Users interested in curated Japanese sake experiences
- Gift purchasers looking for high-quality experiential gifts
- Food/culture enthusiasts who value pairing, regional stories, and guided content

### Secondary
- Prospective members comparing recurring subscription services
- Users discovering the service through SNS or video content
- B2B / partnership inquiries

## 4. Value Proposition
The site must communicate these messages clearly:
- This is more than a gift box; it is a guided experience.
- Sake, local cuisine, and recipe/video content are bundled into one enjoyable journey.
- The service reduces discovery friction and makes pairing approachable.
- The brand provides ongoing enjoyment, not a one-time purchase only.

## 5. MVP Scope
### Included
- Marketing/service site pages
- Strong information architecture and UX copy structure
- Contact / inquiry form
- Member registration, login, logout, My Page, and authenticated route guard
- Newsletter signup
- YouTube embedding and video-entry design
- SNS link integration and social share entry points
- Admin-not-required MVP using code-managed content placeholders or simple CMS-ready content model

### Explicitly excluded from MVP
- Full e-commerce checkout
- Subscription billing management
- Shipment management
- Coupon engine
- Full CRM integration in the initial launch
- Complex role-based admin panel

## 6. Functional Requirements
### FR-01 Marketing Pages
The site shall provide the following pages or equivalent page sections:
1. Home
2. Service Overview
3. Box / Experience Detail
4. Video / Recipe Content Hub
5. FAQ
6. Contact
7. Member Registration / Login
8. Privacy Policy / Terms placeholders

### FR-02 Home Page
The home page shall:
- communicate the service concept above the fold,
- explain what is included in the box,
- explain how the experience works end-to-end,
- surface trust-building content,
- include strong CTA for inquiry / registration / newsletter,
- visually showcase sample content and video linkage.

### FR-03 Service Overview
The service overview page shall explain:
- what the subscription includes,
- how often it is delivered,
- how skip / pause expectations are explained in MVP messaging,
- how cancellation expectations are explained in MVP messaging,
- who it is for,
- why it is differentiated from generic gift boxes,
- how video and recipe content enrich the experience.

### FR-04 Box / Experience Detail
This page shall show:
- sake highlights,
- food / regional cuisine highlights,
- recipe card examples,
- QR / video-linked experience explanation,
- example thematic storytelling.

### FR-05 Video / Recipe Content Hub
The site shall provide a structured area to present video-related content.

MVP behavior:
- list video-linked recipes or themes,
- embed YouTube videos,
- show teaser content and CTA toward registration or inquiry,
- support future expansion to member-only content.

### FR-06 Contact Form
Fields:
- name
- email
- inquiry category
- message

Optional:
- company
- phone

Behavior:
- validate required fields
- save submission
- send notification hook or placeholder
- show success state

### FR-07 Member Registration
MVP member registration is included in the initial launch.

Required behavior:
- email/password signup
- additional optional profile fields including name, nickname, and phone
- login
- logout
- email uniqueness enforcement
- password hashing
- placeholder for password reset future support
- basic My Page after login
- authenticated route guard for My Page

### FR-08 Newsletter Signup
The site shall allow users to subscribe to a newsletter from multiple entry points.

MVP behavior:
- email capture
- consent checkbox / compliance-ready placeholder
- double opt-in flow
- consent logging and source tracking
- duplicate protection
- success state
- external provider integration-ready architecture
- initial provider abstraction prepared for Benchmark Email, while keeping the provider replaceable

### FR-09 SNS Integration
MVP supports:
- outbound SNS links
- social share entry points on suitable pages
- YouTube channel linkage

Future-friendly only; no complex SNS auth required.

### FR-10 SEO / Discoverability
The MVP shall include:
- page-level metadata
- Open Graph basics
- sitemap/robots placeholders
- semantic structure for content-rich landing pages

## 7. Non-Functional Requirements
### NFR-01 Performance
- Fast initial page load on mobile
- Optimized image handling
- Lightweight embeds where practical

### NFR-02 Maintainability
- Single repository
- Clear separation between pages, components, and backend route handlers
- Spec-linked documentation

### NFR-03 Localization readiness
- Japanese-first content
- Architecture should not block future bilingual support

### NFR-04 Security
- Server-side validation for form endpoints
- Password hashing when auth is implemented
- Basic bot/rate-limit protection planned for inquiry/newsletter endpoints

## 8. UX Principles
1. Lead with experience, not raw product inventory.
2. Make the "what is included" answer immediate and visual.
3. Use video as a guided continuation of the physical box experience.
4. Keep conversion CTAs clear but non-aggressive.
5. Reduce subscription anxiety by surfacing FAQ and trust signals.
6. Preserve a refined Japanese premium-food aesthetic.

## 9. Assumptions informed by JP-market pattern research
The following patterns are deliberately reflected in this spec:
- Japanese sake subscription services commonly explain recurring delivery structure and provide FAQ around ongoing membership and account management.
- Related services often bundle editorial material such as newsletters, interviews, or recipe content to enrich perceived value.
- Food/gift EC in Japan commonly emphasizes gift usability, logistics/quality trust, and clear differentiation.
- Sake/food content sites often combine recipe, pairing, video, and SNS/YouTube touchpoints as a discovery funnel.

## 10. Content Requirements
The content model should support:
- hero copy
- service features
- box examples
- recipe/video entries
- FAQ entries
- delivery cadence / skip / cancellation explanation blocks
- gifting use-case content
- regional / brewery storytelling
- corporate gifting or partnership guidance
- testimonials / trust content
- newsletter CTA blocks
- SNS links

## 11. Current Confirmed Direction
- The initial release combines the public marketing site and the account foundation in one launch.
- The public site must clearly explain recurring delivery cadence as well as skip / cancellation expectations in non-commerce wording.
- YouTube video content is public in MVP, while future member-only extension remains possible.
- SNS integration in MVP includes both outbound links and share entry points.
- Placeholder assets and copy may be generated or sourced from replaceable theme-appropriate materials during the proposal and MVP phase.
- Japanese is the default public language. A temporary `zh-CN` testing entry may exist for internal review only.

## 12. Success Metrics for MVP
- Inquiry conversion rate
- Newsletter signup count
- Member registration count
- Video content click-through rate
- Scroll depth / CTA interaction on home page

## 13. Future Expansion
Potential Phase 4+ capabilities:
- purchase flow / checkout
- subscription plan management
- shipping preference management
- coupon or gift campaign support
- CMS or admin console
- member-only recipes or exclusive content
