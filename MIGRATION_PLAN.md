# Plan actualizado de migración de Mapa IA a Codex

Fecha de actualización: 2026-07-16  
Alcance: migración del código del MVP creado en Google AI Studio a un flujo mantenible en Codex/GitHub, sin migración de datos.

## Ejecución registrada — 2026-07-10

Completado localmente sobre el commit `275316a`:

- `npm run verify`: typecheck, lint, unit/API, Firestore Emulator, build, E2E, Promptfoo, audit, Gitleaks, Semgrep y Trivy en verde.
- Docker Buildx produjo `mapa-ia:local` correctamente.
- Smoke test dentro del contenedor: `/api/health` respondió `200`.
- Smoke test de seguridad dentro del contenedor: `/api/gemini/analyze-task` sin token respondió `401`.
- Preflight de despliegue: acepta una configuración destino sintética y rechaza el proyecto original/emulador.
- GCP: la cuenta autenticada tiene acceso al proyecto destino `mapa-ia-53fff` (MAPA IA); billing está activo y asociado al proyecto.
- Firebase: se creó la Web App destino `Mapa IA Web` (`1:613244088454:web:eb82d3ae95a27984bde107`) y su configuración pública compila correctamente el frontend contra `mapa-ia-53fff`; Firestore e Identity Toolkit están habilitados.
- Firestore Native `(default)` fue creado en `southamerica-west1` y las reglas `firestore.rules` fueron publicadas correctamente. La configuración de proveedores de Firebase Authentication aún requiere una acción del administrador en Firebase Console.
- GitHub: rama `agent/codex-migration` publicada y PR draft [#1](https://github.com/sergiozhansen/MAPA/pull/1) abierto contra `main`; `verify`, `codeql` y CodeQL security check están en verde.
- Staging GCP: billing quedó vinculado; APIs, Artifact Registry, WIF, cuentas de servicio y `GEMINI_API_KEY` quedaron configurados. Cloud Run `mapa-ia` está activo en `southamerica-west1` en `https://mapa-ia-dg4i5kbqta-tl.a.run.app`; landing respondió 200 y la API IA sin token respondió 401.
- Firestore: con aprobación explícita se creó la base `(default)` tipo Firestore Native en `southamerica-west1` y se publicaron las reglas `firestore.rules` correctamente.
- Authentication: Identity Toolkit está habilitado, el proveedor Google aparece habilitado (`defaultSupportedIdpConfigs/google.com.enabled=true`) y el cliente OAuth responde correctamente. Los dominios autorizados incluyen localhost, Firebase Hosting y Cloud Run. Falta ejecutar un inicio de sesión interactivo con una cuenta de prueba y confirmar la creación del usuario en UAT.
- Corrección de UAT: el CSP de producción bloqueaba `https://apis.google.com/js/api.js` y provocaba `auth/internal-error` antes del popup. Se añadieron los orígenes mínimos de Firebase/Google al CSP, se desplegó la revisión `mapa-ia-00005-974` y el smoke test ya no muestra errores CSP ni `auth/internal-error`.
- Carga staging posterior a la corrección: 20 VU durante 60 s, 45.333 solicitudes, 0% de errores y p95 de 97,61 ms en `/api/health`.
- Catálogo previo al despliegue: se sustituyó el catálogo por los 120 casos del documento `automatizaciones_n8n_make_links_corregidos_v2.md`; cada registro conserva su `templateUrl`. El botón azul `Importar a Auditoría` importa la tarea, guarda el enlace en la auditoría y abre el template en una pestaña segura. La regresión del catálogo valida 120 IDs únicos, URLs HTTPS y la apertura del template.
- Staging catálogo: el commit `f375f6f` se desplegó en Cloud Run como revisión `mapa-ia-00006-mlh`; el bundle publicado contiene 120 URLs n8n, `/api/health` responde 200 y la API IA sin token responde 401.
- La prueba k6 previa mantiene 20 VU, 0% errores y p95 inferior a 250 ms.
- Prueba k6 repetida: 20 VU durante 60 s, 0% errores, p95 de 693 µs y umbrales cumplidos.

No se accedió a datos reales ni se migraron datos. La provisión de staging ya fue ejecutada; la autenticación social, UAT y la promoción a producción requieren intervención y aprobación del administrador autorizado.

La configuración Firebase del frontend ahora acepta variables `VITE_FIREBASE_*`; el workflow de staging exige `VITE_FIREBASE_PROJECT_ID` y compila la imagen contra el proyecto destino. El archivo de configuración del MVP se conserva sólo como fallback local. Se identificó el repositorio GitHub correcto como `sergiozhansen/MAPA`; su MVP original está bajo el subdirectorio `Mapa IA/`. El remoto local ya apunta a ese repositorio, pero no se ha hecho push porque requiere autenticación `gh` y revisión explícita de la estrategia de reemplazo de la estructura.

## 1. Estado actual y criterio de éxito

El repositorio ya tiene una base funcional verificada en el commit `c5f2da8`:

- React/Vite + Express + Firebase.
- API Gemini con validación de entrada/salida, autenticación Firebase en producción, rate limiting, timeout, CORS y Helmet.
- Firestore Rules con aislamiento por usuario y pruebas con emulador.
- CI con typecheck, lint, unit/API, reglas, build, evaluaciones IA, E2E y escaneos de seguridad.
- Prueba k6 de 20 usuarios virtuales sobre healthcheck: 0% de errores y p95 de 1.56 ms.
- Despliegue diseñado para Cloud Run con imagen inmutable por digest.

Esto no equivale todavía a producción empresarial. Continúan pendientes la configuración real de Google/GitHub, la validación Docker en un runner Linux y la decisión/implementación de multi-tenant y RBAC. El aislamiento actual es por `uid` de Firebase.

## 2. Principio de no migración de datos

No se exportarán, transformarán ni importarán datos de la instancia anterior. El trabajo se limita a código, configuración, pruebas y provisión de infraestructura nueva.

Por tanto:

1. Crear un proyecto Firebase/GCP destino o confirmar uno vacío.
2. Usar datos sintéticos en emuladores y staging.
3. No habilitar scripts de migración, importación, backfill ni acceso a bases productivas.
4. Antes del go-live, decidir explícitamente si el producto inicia con cuentas nuevas.

## 3. Etapas, responsables y puertas de revisión

| Etapa | Trabajo del/de los agentes IA | Revisión/acceso requerido | Salida verificable |
|---|---|---|---|
| 0. Alcance y decisiones | Leer blueprint, código y este plan; mantener una matriz de requisitos; registrar decisiones sobre modelo Gemini, tenancy y dominios | Product owner aprueba alcance, usuarios, países, retención y que no habrá migración | Requisitos versionados y decisiones aprobadas |
| 1. Línea base | Ejecutar `npm ci`, `npm run verify`, E2E, reglas, seguridad y carga; documentar fallos sin tocar producción | Revisor técnico valida que las pruebas usan emuladores/datos sintéticos | Informe de baseline reproducible |
| 2. Hardening de aplicación | Corregir contratos API, auth Firebase, validaciones, límites, logging, errores, hooks y reglas; añadir regresiones | Revisión humana obligatoria para auth, Firestore Rules, prompts y datos personales | PR revisado; gates locales verdes |
| 3. Arquitectura de identidad y tenancy | Implementar, si aplica, organizaciones, membresías, roles y claims; eliminar cualquier dependencia de roles en `localStorage` | Product owner define roles; responsable de seguridad aprueba matriz de permisos | Reglas, backend y pruebas cubren cada permiso; sin acceso cruzado |
| 4. Entorno Google destino | Preparar Firebase Auth, Firestore, Secret Manager, Artifact Registry, Cloud Run, logging/monitoring y cuotas Gemini | Administrador GCP ejecuta/autoriza cambios; agente IA no recibe Owner ni credenciales permanentes | Proyecto staging funcional y secretos cargados |
| 5. CI/CD GitHub | Configurar WIF, variables de environments, protección de `main`, checks obligatorios y promoción por digest | Administrador GitHub instala/configura WIF; maintainer revisa branch protection | PR pasa CI; staging sólo despliega imágenes verificadas |
| 6. Arnés de pruebas | Mantener unit/API, Firebase Emulator, Playwright, Promptfoo con mocks, Semgrep, Gitleaks, Trivy y k6; añadir pruebas de auth/RBAC y límites | QA revisa cobertura y criterios de aceptación; seguridad revisa falsos negativos | Evidencias archivadas por commit; carga sostenida para 20 usuarios |
| 7. Validación de staging | Desplegar sin datos reales; probar login, persistencia, Gemini, errores, rollback, observabilidad y límites | QA/UAT y Product owner firman aceptación; SRE revisa métricas | Checklist staging completo, sin defectos críticos |
| 8. Go-live | Promover el digest aprobado; activar min instances/concurrency acordadas; observar y tener rollback preparado | Aprobación explícita de producción por responsable del sistema | Revisión Cloud Run estable y smoke test post-deploy |
| 9. Operación | Revisar errores, latencia, costo Gemini, cuota, seguridad y dependencia; actualizar plan | Revisión semanal inicial y mensual posterior | Runbook, alertas y backlog de mejoras |

## 4. Accesos Google necesarios

Los accesos deben asignarse al mínimo privilegio y preferiblemente a grupos o cuentas de servicio, nunca compartir contraseñas ni claves JSON.

### Acceso humano puntual

- Administrador del proyecto GCP/Firebase: crear o confirmar proyecto, habilitar APIs, billing, Firebase y dominios.
- Administrador Firebase: habilitar Authentication y Firestore; configurar proveedores y reglas.
- Administrador de seguridad: aprobar IAM, Secret Manager, WIF, dominios y políticas.
- Administrador GitHub: instalar/configurar integración, environments y branch protection.
- Product owner: aprobar roles, UX, modelo IA, límites de uso y aceptación de staging.

### Cuentas de servicio y permisos esperados

- **Deploy**: Artifact Registry Writer, Cloud Run Admin y `iam.serviceAccountUser` únicamente sobre la cuenta runtime.
- **Runtime Cloud Run**: Secret Manager Secret Accessor sólo sobre `GEMINI_API_KEY`; permisos de logging/monitoring requeridos por la plataforma; acceso Firestore sólo si el backend usa Admin SDK para operaciones futuras.
- **GitHub Actions**: Workload Identity Federation restringida al repositorio, ramas y environment autorizados.
- **Desarrollo local**: Firebase Emulator; no requiere acceso a datos reales.

### Servicios/APIs a confirmar

Cloud Run, Artifact Registry, Secret Manager, Firestore, Firebase Authentication, Cloud Logging, Cloud Monitoring, IAM Credentials, Service Usage y el proveedor Gemini elegido.

## 5. Decisiones pendientes antes de producción

1. **Gemini**: mantener API key de AI Studio en Secret Manager o migrar a Vertex AI con identidad de servicio. La segunda opción evita claves estáticas y debe tratarse como cambio de arquitectura.
2. **Tenancy**: confirmar si el producto es individual (modelo actual por `uid`) o colaborativo (organizaciones/RBAC). No habilitar usuarios empresariales hasta cerrar esta decisión.
3. **Dominio y Auth**: dominio final, proveedores de login, verificación de email, recuperación de cuenta y URLs autorizadas.
4. **Capacidad**: confirmar que Cloud Run `max=4`, `concurrency=8` y el límite IA de 10 solicitudes/minuto por instancia satisfacen el SLA de 20 usuarios.
5. **Datos**: confirmar por escrito que no se hará importación y que las cuentas comienzan vacías.

## 6. Criterios de liberación

No liberar si falta cualquiera de estos puntos:

- CI verde en el commit promovido.
- Docker build reproducible en GitHub Actions/Linux.
- Auth y Firestore Rules probadas contra acceso anónimo, usuario ajeno y usuario autorizado.
- Sin vulnerabilidades altas/críticas y sin secretos detectados.
- Staging probado con datos sintéticos y smoke test de Gemini.
- Secret Manager, WIF, IAM, dominio y rollback verificados.
- Aprobación humana de seguridad, QA, producto y producción.

## 7. Secuencia inmediata recomendada

1. Product owner confirma las cinco decisiones pendientes.
2. Administrador GCP crea/confirma el proyecto destino vacío y los environments `staging`/`production`.
3. Administrador GitHub configura WIF, variables y protecciones siguiendo los workflows existentes.
4. Agente IA implementa las pruebas faltantes de auth/RBAC según la decisión de tenancy.
5. CI construye y publica la imagen; staging se despliega por digest.
6. QA ejecuta UAT y prueba de carga; seguridad revisa logs, IAM y reglas.
7. Sólo con todas las firmas se promueve a producción.
