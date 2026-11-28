# Sprint 01 — Fundamentos
Inicio propuesto: 2026-11-28; duración propuesta 7 días. Objetivo: app local navegable y verificable, documentación y riesgos iniciales claros. No comprometer todos los tickets de autenticación antes de validar capacidad y servicios.

## Sprint Backlog

| Ticket | Entrega prevista |
|---|---|
| TOL-001 | Base local reproducible y portada inicial |
| TOL-005 | Documentación y proceso Scrum |
| TOL-006 | Arquitectura modular mínima |
| TOL-012 | Validación de opciones gratuitas y condiciones |
| TOL-015 | Estudio de voz, sujeto a capacidad |
| TOL-016 | Estudio de Cloudflare, Next.js e IA gratuita, sujeto a capacidad |

Consulta los [estados vigentes](../backlog.md). El modelo de datos y la autenticación se replanifican según los resultados del sprint.

## TOL-001 — Project Setup
Cierre aprobado con excepción única de PR. Consulta [la aprobación y sus evidencias](../progress.md#2026-11-28--cierre-de-tol-001).

Como desarrollador, quiero una base local reproducible para implementar el producto sin dependencias pagadas.
- [x] Inspección de Node, npm, Git, archivos previos.
- [x] Next.js App Router con TS strict, Tailwind, ESLint y src/; npm lockfile.
- [x] Landing inicial con identidad y cinco habilidades, responsive básico.
- [x] README con setup y scripts; .env.example sin secretos; .env.local ignorado.
- [x] Documentos intactos; estructura modular mínima; sin integrar proveedores.
- [x] Git inicializado o repo existente respetado; estrategia main/develop/feature documentada. Ramas/PR remotos pendientes de autorización.
- [x] Lint, typecheck y build ejecutados con resultados reales; smoke test local si entorno lo permite.
- [x] Progreso y diff revisados; limitaciones y commit sugerido.

## TOL-005 — Documentación y Scrum

- [x] Definir reglas permanentes de agentes, ramas, PR y desarrollo individual con Ready, Done y plantillas.
- [x] Distinguir arquitectura implementada, propuestas y entornos. Documentar el mecanismo de ADR.
- [x] Formalizar los requisitos y vincular requisitos, tickets y comprobaciones, con estado de evidencia.
- [x] Documentar pruebas, datos, seguridad, errores y alternativas de presupuesto cero.
- [x] Registrar el cierre aprobado de TOL-001, riesgos y deuda técnica.
- [x] Validar referencias, coherencia, alcance documental y credenciales. Registrar resultados en [progreso](../progress.md).

## TOL-006 — Arquitectura modular mínima

Como desarrollador, quiero separar la composición de rutas de la interfaz de cada funcionalidad para ampliar el monolito con límites claros.

- [x] Aplicar la estructura por funcionalidades y documentar las responsabilidades de `app`, `features`, `shared`, `server` y `lib`.
- [x] Configurar el alias y revisar que las importaciones no formen ciclos ni crucen límites cliente-servidor.
- [x] Conservar la portada, su contenido, sus estilos, su respuesta HTTP y la navegación por teclado.
- [x] Verificar instalación, lint, tipos, build, auditoría y diff. Confirmar dependencias y coste de 0 COP.
- [x] Registrar evidencias y limitaciones, con [estado en el Product Backlog](../backlog.md).

Las actividades de Planning, Review y Retro se rigen por [Scrum individual](../scrum.md).
