# AGENTS.md

## Project mode
This repository is operated in a **spec-driven AI-native workflow**.
Human and AI must treat the spec as the source of truth.

## Core rules
1. Read `specs/00-product-spec.md` before making code changes.
2. Do not expand scope beyond the current phase.
3. Keep frontend and backend in this single repository.
4. Prefer small, reviewable commits aligned with one spec subsection.
5. Do not invent payment/subscription billing flows unless the spec explicitly moves into that phase.
6. Preserve Japanese-first product language in UI copy placeholders.
7. Any new page or API must be linked back to a documented requirement.

## Delivery phases
- Phase 0: specification and IA
- Phase 1: marketing site + inquiry + newsletter
- Phase 2: lightweight membership and my page foundation
- Phase 3: content/video linkage and operations tooling
- Future: commerce / subscription billing if approved

## Implementation conventions
- Frontend: Next.js App Router, server components by default
- Backend: route handlers under `app/api/*`
- Validation: Zod
- Persistence: Prisma
- Styling: Tailwind
- Copy: Japanese UI strings first, English comments allowed

## Guardrails for AI agents
- Never delete spec files.
- Never refactor structure across phases without updating the spec.
- If a requirement is ambiguous, add a note to `docs/open-questions.md` instead of silently deciding.
- For each implemented feature, add or update acceptance criteria in `docs/acceptance-criteria.md`.

## Preferred execution loop
1. Read spec
2. Produce a brief plan for the current phase
3. Implement one vertical slice
4. Run lint/typecheck
5. Update docs if behavior changed

## Language and Output Policy

This project is developed for a Japanese client.

Mandatory rules:
- All user-facing website copy MUST be Japanese by default.
- All backend error messages returned to frontend MUST be Japanese.
- All source code comments MUST be Japanese.
- All placeholder text, form validation messages, empty-state text, success messages, and toast messages MUST be Japanese.
- All seed/demo content intended for visible UI MUST be Japanese by default.

Additional rule for internal development/testing:
- Frontend MUST reserve a language switch entry for Simplified Chinese (`zh-CN`) for internal testing.
- Japanese (`ja`) is the default locale.
- Chinese is only a secondary/testing locale and must not affect the Japanese-first information architecture.

Implementation expectations:
- Never hardcode mixed Chinese into default Japanese UI.
- Introduce i18n structure from the beginning, even if Phase 1 only fully completes `ja`.
- Error code should be stable in English-like machine format, but error message text shown to frontend must be Japanese.
    - Example:
        - `code: "EMAIL_ALREADY_REGISTERED"`
        - `message: "このメールアドレスは既に登録されています。"`

Codex working rules:
- When generating components, APIs, validation logic, or comments, use Japanese consistently.
- When uncertain, prefer Japanese for anything visible to frontend or readable by developers inside source files.