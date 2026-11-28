# AGENTS.md — Think Out Loud (TOL)

## Misión y restricciones
Construir una plataforma web EdTech para aprender inglés mediante listening, speaking, reading, writing y thinking out loud. Lema: Don't just learn English. Think in English. MVP con una unidad A1 completa. Presupuesto obligatorio: 0 COP de infraestructura y APIs; no habilitar facturación, contratar servicios, comprar dominios, ni requerir APIs de pago. Los límites y términos de servicios gratuitos son hipótesis hasta verificarlos. Codex es una herramienta de desarrollo, no el tutor de producción.

## Antes de cada tarea
- Lee `docs/product.md`, `docs/architecture.md`, `docs/data-quality.md`, `docs/zero-budget.md` y el ticket aplicable en `docs/backlog.md` y `docs/sprints/sprint-01.md` (o sprint vigente). Consulta ADRs y `docs/progress.md`.
- Inspecciona el repositorio, estado de Git y dependencias existentes. No sobrescribas trabajo previo; no borres cambios del usuario. Si hay contradicciones materiales, explica y documenta una decisión propuesta antes de implementarla.
- Trabaja por ticket, no implementes todo el producto de golpe. Explica en español claro el plan, archivos afectados y riesgos. Código, nombres y commits en inglés.

## Ingeniería
- Next.js App Router + TypeScript estricto + Tailwind; monolito modular por features. Supabase/PostgreSQL y Cloudflare son candidatos, no dependencias obligatorias para el primer incremento local.
- Validación en límites con Zod cuando corresponda; errores tipados y estados loading/error/empty/success. Mantener UI separada de lógica de negocio y proveedores. Evitar abstracciones y dependencias innecesarias.
- Motor determinista para ejercicios cerrados; adaptadores de voz e IA con mock y fallback guiado. No presentar transcripción como medición fiable de pronunciación. No enviar respuestas a un proveedor cuando las reglas basten. Nunca presentar simulaciones como IA real.
- No introducir secretos en código, logs, commits o variables públicas; .env.example con valores ficticios; .env.local ignorado. Validar autenticación y autorización en servidor; RLS por propietario. Minimizar datos, no guardar voz por defecto, no registrar conversaciones privadas. Tutor educativo con límites de seguridad y privacidad apropiados para menores; verificar elegibilidad y consentimiento antes de habilitar terceros, nunca eludir condiciones de edad.
- Priorizar accesibilidad, teclado, controles de audio, diseño responsive y mensajes de error recuperables. No usar material educativo sin permiso o licencia compatible.

## Flujo Scrum y Git
- Un ticket a la vez, con criterios de aceptación comprobables. Estados: To Do / In Progress / Code Review / Done; Done solo si se verificó. Mantener `docs/progress.md` y sprint/backlog al día. Registrar decisiones significativas en ADRs.
- main estable, develop integración, feature/<ticket>-<slug> para trabajo. No ejecutar push, merge, deploy, operaciones destructivas ni crear cuentas sin autorización explícita. No forzar Git ni modificar ramas protegidas. No inventar PRs ni resultados.
- Commits convencionales propuestos: feat, fix, docs, test, chore, refactor.
- Ejecuta pruebas pertinentes, lint, typecheck y build cuando estén disponibles; si no existen aún, indícalo. Revisa diff. No marques una tarea completa si falta un criterio. Informa comandos, resultados, pendientes y limitaciones; no digas que algo se probó si no ocurrió.

## Primera tarea
TOL-001: configuración local inicial, sin integrar servicios externos. Usa `START-CODEX.md` y `docs/sprints/sprint-01.md` para el alcance. No avanzar automáticamente a otros tickets.
