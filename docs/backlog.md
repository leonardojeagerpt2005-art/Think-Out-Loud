# Product Backlog

Registro principal de estados. Consulta el [Sprint 01](sprints/sprint-01.md), las [reglas Scrum](scrum.md) y la [trazabilidad de requisitos](product.md#matriz-de-trazabilidad).

Épicas EP-01 infraestructura, EP-02 auth, EP-03 onboarding, EP-04 dashboard, EP-05 aprendizaje, EP-06 voz, EP-07 lectura/escritura, EP-08 thinking, EP-09 IA, EP-10 gamificación, EP-11 seguridad/calidad, EP-12 despliegue.

| Ticket | Tarea | Sprint propuesto | SP tentativos | Estado |
|---|---|---|---|---|
| TOL-001 | Project setup local | 1 | 3 | Done |
| TOL-005 | Documentación y Scrum | 1 | 2 | Code Review |
| TOL-006 | Arquitectura modular mínima | 1 | 2 | To Do |
| TOL-012 | Verificar opciones gratuitas y condiciones | 1 | 2 | To Do |
| TOL-015 | Spike voz con detección/fallback | 1 | 3 | To Do |
| TOL-016 | Spike Cloudflare/Next/IA gratuita | 1 | 3 | To Do |
| TOL-007 | Modelo de datos y migraciones | 1–2 | 3 | To Do |
| TOL-008 | Configuración Supabase y RLS | 1–2 | 3 | To Do |
| TOL-002 | Registro | 1–2 | 5 | To Do |
| TOL-009 | Login y recuperación | 1–2 | 5 | To Do |
| TOL-010 | Manejo central de errores | 1–2 | 3 | To Do |
| TOL-011 | Pruebas auth | 1–2 | 3 | To Do |
| TOL-003 | Onboarding persistente | 2 | 5 | To Do |
| TOL-017 | Learning Engine | 2 | 5 | To Do |
| TOL-023 | Dashboard y progreso | 2 | 5 | To Do |
| TOL-018 | Correction Engine | 3 | 8 | To Do |
| TOL-024 | Reading y Writing A1 | 3 | 5 | To Do |
| TOL-019 | Reconocimiento de voz y fallback | 4 | 5 | To Do |
| TOL-025 | Listening A1 | 4 | 5 | To Do |
| TOL-013 | Contrato AIProvider | 4–5 | 3 | To Do |
| TOL-014 | MockProvider | 4–5 | 2 | To Do |
| TOL-004 | Tutor Speaking por turnos | 5 | 5 | To Do |
| TOL-020 | Control de cuota | 5 | 3 | To Do |
| TOL-021 | Fallback sin IA | 5 | 5 | To Do |
| TOL-022 | Evaluar IA en navegador (opcional) | posterior | 5 | To Do |
| TOL-026 | Think Out Loud Mode | 5 | 5 | To Do |
| TOL-027 | Eliminación de datos y revisión privacidad | 6 | 5 | To Do |
| TOL-028 | E2E, accesibilidad y despliegue gratuito | 6 | 5 | To Do |
| TOL-029 | Diccionario, Error Notebook y gamificación | posterior | por estimar | To Do |

Roadmap tentativo 6 sprints semanales: fundamentos, onboarding/motor, lectura/escritura, voz, thinking/tutor, QA/lanzamiento. No compromiso de fecha ni capacidad medida. Priorizar un incremento pequeño; si trabaja una sola persona, adaptar prácticas Scrum sin inventar roles/equipo. Sprint Planning, revisión diaria breve, Review y Retro; no declarar historia terminada sin evidencia. SP son esfuerzo relativo, no horas. Revisar capacidad después del primer sprint.

## Criterios clave de tickets
- TOL-002: cuenta segura, validación, errores comprensibles, verificación según proveedor, onboarding, evitar enumeración y duplicados; sin secretos.
- TOL-003: avanzar/retroceder/omitir, guardar estado, reabrir, no forzar tutorial repetido.
- TOL-004: permiso, transcripción, feedback, respuesta de audio cuando compatible, fallback explícito y finalizar; no confundir STT con pronunciación.
- TOL-017/018: contenido original versionado, evaluadores tipados, variantes válidas y pruebas de corrección; no fingir capacidad para texto libre.
- TOL-020/021: límite seguro global/individual; si cuota o proveedor falla, ninguna facturación y actividad guiada funcional; tests de fallos.
- TOL-028: prueba de flujo principal, revisión de seguridad y términos, despliegue solo con aprobación y sin gasto.
