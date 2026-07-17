# Mapa IA - Repository Guidance

## Objective

Maintain the M.A.P.A. product behavior while moving the MVP toward a secure, tested, multi-tenant Cloud Run and Firebase deployment for 20 concurrent users.

## Required workflow

1. Read `README.md`, `SECURITY.md`, `package.json`, and the affected source before editing.
2. Preserve the M.A.P.A. formulas, the four-stage workflow, catalog content, and existing Spanish UI unless the task explicitly changes product behavior.
3. Never commit `.env` files, credentials, personal identifiers, Firebase exports, or generated `gha-creds-*.json` files.
4. Use Firebase emulators and mocked AI responses for automated tests. Production data and live Gemini calls are forbidden in PR checks.
5. Any authentication, authorization, Firestore rule, migration, or Gemini contract change must include regression tests.
6. Run `npm run verify` before handing off code. Run `npm run test:e2e` for user-visible changes and the relevant security scan for security-sensitive changes.

## Architecture boundaries

- Browser code must never receive the Gemini API key or Google service-account credentials.
- Authorization must be enforced by Firestore Rules for client SDK access and by the backend for Admin SDK access.
- Do not treat `localStorage`, UI visibility, or client-provided roles as authorization.
- Validate all external input and AI output with explicit schemas.
- Log request identifiers and outcomes, not prompts, RUT/DNI values, addresses, email bodies, access tokens, or secrets.

## Commands

- Development: `npm run dev`
- Type checking: `npm run typecheck`
- Lint: `npm run lint`
- Unit tests: `npm test`
- Firestore rules tests: `npm run test:rules`
- Browser tests: `npm run test:e2e`
- Build: `npm run build`
- Full local gate: `npm run verify`

## Change safety

- Keep changes small and reviewable.
- Do not use `npm audit fix --force`.
- Do not deploy or migrate data without an export, an idempotent migration, staging evidence, and an explicit production approval.
- Do not reduce test coverage or weaken Firestore rules to make a check pass.
