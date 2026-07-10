# Security Policy

## Supported branch

Security fixes are maintained on `main`. Production deployments must use an immutable commit or image digest that passed the required GitHub checks.

## Reporting

Report suspected vulnerabilities privately to the repository owner. Do not place credentials, access tokens, RUT/DNI values, customer data, exploit payloads containing real data, or Firebase exports in a public issue.

## Required controls

- Secrets belong in `.env.local` for local development and Google Secret Manager for deployed services.
- GitHub Actions must authenticate to Google Cloud through Workload Identity Federation, never a long-lived service-account JSON key.
- Automated tests use Firebase emulators and synthetic data.
- High and critical dependency findings block delivery. Production dependencies must have zero moderate-or-higher findings. Development-only findings are reviewed separately and do not ship in the runtime image; the current Firebase CLI advisory is tracked until its upstream dependency chain provides a compatible fix.
- Changes to authentication, RBAC, tenant boundaries, Firestore Rules, imports, exports, or Gemini prompts require security regression tests.

## Incident response

1. Disable or rotate the affected credential.
2. Preserve relevant audit logs without copying personal data into tickets.
3. Roll back to the last verified Cloud Run revision if production behavior is affected.
4. Patch and validate in staging.
5. Document impact, affected tenants, remediation, and follow-up controls.
