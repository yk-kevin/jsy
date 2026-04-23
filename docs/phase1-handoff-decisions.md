# Phase 1 Handoff Decisions

## Purpose
This document records the working decisions that have been approved internally for the initial implementation.
These decisions are valid for Phase 1 delivery unless the client later requests changes.

At the end of Phase 1, this document should be shared with the client as:
- a record of what assumptions were used for implementation,
- a checkpoint for confirming which decisions remain valid,
- a reference for Phase 2 change requests.

## Decision Status
- These are implementation-driving decisions.
- They are not treated as irreversible product rules.
- The client may request changes after reviewing the Phase 1 delivery.

## Approved Phase 1 Decisions

### Release Scope
- Phase 1 will combine the marketing site and the account foundation in one release.
- The initial release includes registration, login, logout, My Page, and route protection.
- Commerce, checkout, subscription billing, shipment management, and admin tooling remain out of scope.

### Public Site Messaging
- The public site should explicitly explain recurring delivery cadence.
- The public site should explicitly explain skip expectations in MVP wording.
- The public site should explicitly explain cancellation expectations in MVP wording.
- These explanations should reduce user anxiety without implying that full subscription management is already implemented.

### SNS and Video
- Video content is public in Phase 1.
- SNS integration includes outbound SNS links.
- SNS integration also includes social share entry points on suitable pages.
- Complex SNS login or social auth is excluded.

### Placeholder Content and Assets
- Placeholder copy, stories, and visuals may be generated internally for the initial build.
- Theme directions that may be generated internally include brand story, gifting scenes, regional culture stories, brewery stories, and corporate gifting narratives.
- Generated or temporary materials are expected to be replaceable later with client-approved content.

### Newsletter Direction
- Newsletter signup in Phase 1 should support double opt-in.
- The implementation should preserve consent-related data needed for provider integration.
- The initial provider direction is Benchmark Email.
- The integration should remain replaceable so another provider can be adopted later if needed.

### CRM Direction
- CRM integration is not part of the initial release.
- Data structures should remain ready for future CRM synchronization.

### Registration Fields
- Email and password are required.
- Name, nickname, and phone should be available as optional fields.
- Optional fields should not block registration in MVP.

### Language Policy
- All public-facing default copy should be Japanese.
- A temporary `zh-CN` entry may exist only for internal testing and review.
- The temporary Chinese testing entry is not part of the client-facing information architecture.

## Items To Reconfirm With The Client At Phase 1 Handoff
- Whether the current explanation of delivery cadence, skip, and cancellation matches the desired business wording.
- Whether the current My Page scope is sufficient for the next phase.
- Whether the generated placeholder content should be replaced immediately or iteratively.
- Whether Benchmark Email remains acceptable as the initial provider direction.
- Whether the planned CRM destination changes the required data fields or event design.
- Whether the SNS links and share targets need adjustment.
- Whether legal text, alcohol notices, and compliance wording require revision.

## How To Use This Document
- During implementation: treat this document as the current decision log.
- During Phase 1 review: share this document with the client and confirm each section.
- During Phase 2 planning: use client feedback on this document to define change requests and reprioritize scope.
