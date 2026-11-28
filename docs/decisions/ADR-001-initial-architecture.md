# ADR-001 — Decisiones iniciales

Fecha: 2026-11-28. Estado: Proposed para la arquitectura del MVP. Next.js, TypeScript estricto y Tailwind ya están verificados como base local en TOL-001.

## Contexto

Entregar una unidad A1 con un equipo individual y un presupuesto de infraestructura y APIs de 0 COP.

## Alternativas, decisiones y consecuencias
- Monolito modular Next.js/TypeScript/Tailwind en lugar de microservicios: velocidad y menor operación; vigilar compatibilidad del despliegue.
- PostgreSQL/Supabase candidato en lugar de persistencia propia de producción: relaciones, RLS y auth; validar cuotas, correo y elegibilidad.
- Presupuesto cero obligatorio; Cloudflare gratuito candidato en lugar de planes de pago; fallback a demo local si no es viable.
- IA híbrida con motor determinista, mock y proveedor opcional: menor dependencia y coste, pero cobertura de correcciones limitada; distinguir modos.
- Web Speech API candidato para prototipo: menor coste, compatibilidad y privacidad variables; alternativa accesible y prueba de calidad.
- A1 primero, una unidad, no todos los niveles: entrega temprana; no afirmar que equivale a certificación.

## Evidencia

Consulta [la arquitectura implementada](../architecture.md#base-implementada) y [las comprobaciones de TOL-001](../progress.md#2026-11-28--cierre-de-tol-001). Las opciones de proveedor requieren validación por ticket.
