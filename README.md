# Gift Box Service Site Starter

Single-repo starter for a Japan-market subscription gift box service site.

## Stack
- Next.js App Router
- TypeScript
- Tailwind CSS
- Prisma
- Single repository for frontend + backend API routes

## Goal
This repository is intentionally initialized as a **spec-first AI-native starter**.
It is meant to be handed to Codex or another coding agent to continue implementation from the included specifications.

## Included
- Product spec and phased delivery plan
- AI collaboration rules (`AGENTS.md`)
- Architecture and information architecture docs
- Phase 1 handoff decision log (`docs/phase1-handoff-decisions.md`)
- Homepage visual asset replacement guide (`docs/homepage-asset-replacement-guide.md`)
- Minimal Next.js app skeleton
- API route placeholders for contact, registration, newsletter
- Prisma schema placeholder for MVP entities

## Recommended implementation order
1. Read `specs/00-product-spec.md`
2. Read `specs/01-phased-delivery-plan.md`
3. Read `docs/information-architecture.md`
4. Read `docs/content-model.md`
5. Let Codex implement Phase 1 only

## Local setup
```bash
npm install
npm run dev
```

## Mail and ops setup
- `MAIL_DELIVERY_MODE=log` logs outgoing mail payloads to the server console in development.
- `MAIL_DELIVERY_MODE=disabled` turns off mail delivery and will block newsletter confirmation completion.
- `OPS_NOTIFICATION_EMAIL` is the destination for contact notification mail.
- `OPS_ACCESS_TOKEN` enables the protected `/ops` operations screen.

## Notes
- This starter intentionally avoids overbuilding payments or a full subscription commerce flow in MVP.
- Membership is scoped as a lightweight account and content/lead capture foundation first.
