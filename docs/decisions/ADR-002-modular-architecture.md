# ADR-002 — Límites de la arquitectura modular

- **Fecha** 2026-11-28
- **Estado** Proposed, implementado en la rama de TOL-006 y pendiente de revisión.
- **Contexto** La ruta inicial mezclaba la composición de App Router con la vista de portada. El equipo necesita límites claros para incorporar funcionalidades sin aumentar el coste ni modificar la experiencia existente.

## Alternativas

- Mantener la vista en `app` hasta que haya más rutas. Conserva la estructura más pequeña, con una separación de responsabilidades menos visible.
- Extraer la vista a su funcionalidad y documentar las capas futuras. Aplica la convención sobre código existente.
- Crear desde ahora todas las capas y contratos. Facilita mostrar el árbol completo, a costa de mantener archivos sin consumidores.

## Decisión y consecuencias

Extraer la vista a `features/landing` y dejar `app/page.tsx` como punto de composición. Configurar `@/*` en TypeScript y mantener importaciones relativas dentro de cada funcionalidad. La portada permanece como Server Component. Incorporar `shared`, `server` y `lib` solo cuando se necesiten, según los [límites documentados](../architecture.md#responsabilidades-y-dependencias).

El cambio conserva las dependencias instaladas y el coste de 0 COP. Cada futura incorporación debe respetar el sentido de las importaciones y la frontera entre cliente y servidor.

## Evidencia

Consulta [el registro de TOL-006](../progress.md#2026-11-28--tol-006--code-review).
