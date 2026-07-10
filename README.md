# Mapa IA

Aplicación React, Express y Firebase basada en la metodología M.A.P.A. para mapear, analizar, priorizar y automatizar tareas repetitivas.

## Requisitos

- Node.js 22
- npm 10
- Java 21 o posterior para Firebase Emulator
- Firebase CLI
- Chromium de Playwright
- Opcionales para el gate de seguridad completo: `gitleaks`, `semgrep`, `trivy`, `k6` y Docker

## Configuración local

```bash
npm ci
cp .env.example .env.local
npx playwright install chromium
npm run dev
```

`GEMINI_API_KEY` solo debe existir en `.env.local` durante el desarrollo y en Google Secret Manager durante el despliegue. Nunca debe exponerse al frontend o versionarse.

La aplicación queda disponible en `http://127.0.0.1:3000` y el healthcheck en `/api/health`.

## Verificación

```bash
npm run typecheck
npm run lint
npm test
npm run test:rules
npm run build
npm run test:e2e
npm run security:deps
```

El gate local principal es:

```bash
npm run verify
```

Las pruebas de reglas utilizan el proyecto reservado `demo-mapa-ia` y Firebase Emulator; no acceden a producción.

La prueba de carga del healthcheck ejecuta 20 usuarios virtuales durante un minuto:

```bash
BASE_URL=http://127.0.0.1:3000 npm run test:load
```

## Despliegue

Los workflows de GitHub usan Workload Identity Federation y variables de entorno de GitHub. No se aceptan claves JSON de service accounts.

Variables requeridas en los entornos `staging` y `production`:

- `GCP_PROJECT_ID`
- `GCP_REGION`
- `GCP_ARTIFACT_REPOSITORY`
- `CLOUD_RUN_SERVICE`
- `GCP_WORKLOAD_IDENTITY_PROVIDER`
- `GCP_DEPLOY_SERVICE_ACCOUNT`
- `GCP_RUNTIME_SERVICE_ACCOUNT`

Producción despliega una imagen con el mismo SHA que ya fue construida y verificada en staging.

## Seguridad

Consulta `SECURITY.md` y `AGENTS.md` antes de modificar autenticación, roles, reglas, persistencia, importaciones, exportaciones o integración Gemini.

El plan vigente de migración, incluyendo responsables IA, revisiones humanas, accesos Google y el alcance sin migración de datos, está en [`MIGRATION_PLAN.md`](./MIGRATION_PLAN.md).
