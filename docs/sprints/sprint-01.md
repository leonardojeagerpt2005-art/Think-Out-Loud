# Sprint 01 — Fundamentos
Inicio propuesto: 2026-11-28; duración propuesta 7 días. Objetivo: app local navegable y verificable, documentación y riesgos iniciales claros. No comprometer todos los tickets de autenticación antes de validar capacidad y servicios.

## Compromiso inicial propuesto
TOL-001, TOL-005, TOL-006 y TOL-012. Spikes TOL-015/016 si hay capacidad. Modelo, auth y resto se replanifican según resultados, sin cambiar requisitos del MVP.

## TOL-001 — Project Setup
Estado: Code Review. Evidencia en [el registro de progreso](../progress.md).

Como desarrollador, quiero una base local reproducible para implementar el producto sin dependencias pagadas.
- [x] Inspección de Node, npm, Git, archivos previos.
- [x] Next.js App Router con TS strict, Tailwind, ESLint y src/; npm lockfile.
- [x] Landing inicial con identidad y cinco habilidades, responsive básico.
- [x] README con setup y scripts; .env.example sin secretos; .env.local ignorado.
- [x] Documentos intactos; estructura modular mínima; sin integrar proveedores.
- [x] Git inicializado o repo existente respetado; estrategia main/develop/feature documentada. Ramas/PR remotos pendientes de autorización.
- [x] Lint, typecheck y build ejecutados con resultados reales; smoke test local si entorno lo permite.
- [x] Progreso y diff revisados; limitaciones y commit sugerido.

## Daily / Review / Retro
Registrar en docs/progress.md: hecho, siguiente, bloqueos, comandos y resultados. En Review mostrar incremento local y criterios. En Retro ajustar capacidad, dependencias y alcance. No desplegar automáticamente.
