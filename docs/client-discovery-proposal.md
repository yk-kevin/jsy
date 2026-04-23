# Client Discovery Proposal

## Purpose
This document translates the current client brief into a discussion-ready internal proposal set.
It is intended for requirement alignment, not as a final commitment on implementation scope or delivery dates.

## Source Inputs
- Client brief for a new gift box service site
- Existing product spec in `specs/00-product-spec.md`
- Existing phased plan in `specs/01-phased-delivery-plan.md`
- Existing IA and content-model drafts in `docs/`

## Confirmed Client Requirements
### Business Context
- The client operates an online recurring gift box service and wants a new service site to support business expansion.
- The service combines sake, recipe cards, and regional cuisine.
- Recipe cards connect to YouTube videos through a QR-based viewing flow.

### Requested Scope
- New service site production
- Content planning that explains the service appeal
- YouTube integration design, including content paths and embedding strategy
- A proposal for page structure, page count, and initial feature scope
- A proposal for schedule and phased rollout

### Required Functions
- Contact form
- Member registration
- Newsletter signup

### Optional Function
- SNS integration

### Evaluation Priorities
- UI/UX that uses content and video effectively
- Ability to work collaboratively in an early-stage requirement phase
- Supportive partner behavior from early discovery onward

## Confirmed Working Decisions
- The initial release will combine the public marketing site and the account foundation in one launch.
- Initial account scope includes registration, login, logout, My Page, and route protection.
- The public site should explicitly explain recurring delivery cadence, skip expectations, and cancellation expectations in customer-facing copy.
- SNS integration in MVP includes both outbound links and social share entry points.
- Video content is public in MVP.
- Placeholder content, visuals, brand story, gifting scenes, regional culture stories, brewery stories, and corporate gifting narratives may be generated for the proposal and replaced later with client-approved materials.
- The newsletter architecture should support double opt-in from day one.
- The initial newsletter provider should default to Benchmark Email because it is widely used in Japan-facing email marketing, offers Japanese-language support, and provides REST API integration, while the implementation remains replaceable.
- Inquiry and subscriber data should remain ready for later CRM synchronization, but CRM is not part of the initial launch.
- Registration should include optional fields such as name, nickname, and phone without making them hard requirements in MVP.
- All public-facing copy should default to Japanese.

For the implementation-facing decision log that should also be shared again at Phase 1 handoff, see `docs/phase1-handoff-decisions.md`.

## Inferred Needs To Validate
- The public site likely needs to explain the recurring nature of the service without introducing checkout or billing in MVP.
- The site likely needs stronger trust-building content than a simple brochure site: sample box story, how the experience works, FAQ, and reason-to-believe sections.
- Video is not just media support. It is part of the product experience and should act as both engagement content and conversion support.
- Membership in the near term appears to mean account foundation only, not paid subscription operations.
- Mobile-first behavior is likely important because discovery may come from YouTube or SNS traffic.

## Proposed MVP Boundary
### In Scope
- Public marketing site with strong service explanation
- Box and experience storytelling pages
- Video and recipe hub with YouTube embeds
- Contact submission flow
- Newsletter signup flow
- Registration, login, logout, My Page, and route protection
- Legal placeholder pages
- Outbound SNS links, social share entry points, and YouTube channel linkage

### Explicitly Out Of Scope
- Online checkout
- Subscription billing management
- Shipment management
- Order history
- Coupon or campaign engine
- Complex admin panel
- SNS login or complex social auth

## Recommended Information Architecture
### Public Pages
- `/`
  - Hero, included contents, how the experience works, featured video, trust signals, CTA blocks
- `/service`
  - Service concept, target users, differentiators, recurring experience explanation
- `/experience`
  - Box details, sake and food examples, regional storytelling, recipe card and QR flow explanation
- `/videos`
  - Video and recipe hub with embedded YouTube entries and CTA into inquiry, newsletter, or registration
- `/faq`
  - Subscription anxiety reduction, usage expectations, account basics, and service explanations
- `/contact`
  - Main lead capture path for high-intent visitors and B2B or partnership inquiries
- `/privacy`
- `/terms`

### Account-Related Pages
- `/register`
- `/login`
- `/mypage`
  - Included in the initial release

### Navigation Recommendation
- Home
- Service
- Experience
- Videos
- FAQ
- Contact
- Register

## Recommended Conversion Paths
### Path A: new visitor
Home -> Service -> FAQ -> Contact or Newsletter

### Path B: content-driven visitor
Home or Videos -> Experience -> Register or Newsletter

### Path C: high-intent visitor
Home -> Service -> Contact or Register

## Approved Delivery Direction
### Initial release
- Phase 0: discovery, IA, content structure, requirement alignment
- Phase 1: public marketing site, contact, newsletter, SEO baseline, registration, login, logout, My Page, and route guard

### Follow-up phase
- Phase 2: account refinement, newsletter and CRM-readiness hardening, and richer member operations preparation

### Later expansion
- Phase 3: richer video and content experience

## Draft Schedule For Discussion
This is a working proposal, not a commitment.

### Track A: approved direction
- Discovery and proposal alignment: 3 to 5 business days
- Phase 1 integrated MVP: 3 to 5 weeks
- Phase 2 account and operations hardening: 1 to 2 weeks
- Phase 3 content and video enrichment: 1 to 2 weeks when content inventory is ready

### Dependencies That Affect Schedule
- Availability of Japanese copy and brand assets
- Availability of box photos, sample content, and YouTube URLs
- Availability of legal copy and final SNS account destinations
- Decision on inquiry notification destination and future CRM target

## Immediate Discussion Topics
- Confirm what inquiry categories and notification targets are required at launch.
- Confirm the future CRM target and what fields must be preserved for later synchronization.
- Confirm the final SNS account URLs and sharing targets to prioritize.
- Confirm the legal copy and alcohol-related compliance wording needed for public pages.
- Confirm what client-provided materials should replace generated placeholders first.

## Notes For Implementation Threads
- Keep the spec aligned to the current non-commerce MVP boundary.
- Keep Japanese as the default product language.
- Any temporary `zh-CN` testing entry should remain an internal testing aid and not redefine the client-facing IA.
