# Arquitectura — propuesta inicial

Monolito modular, Next.js App Router, TypeScript strict, Tailwind, npm. Backend mediante route handlers y servicios de servidor cuando sean necesarios. Supabase Auth + PostgreSQL candidato; Cloudflare Workers/OpenNext candidato de despliegue previa prueba de compatibilidad. No microservicios ni infraestructura AWS en MVP. Zod, Vitest, Playwright según necesidad; no instalar todo de entrada. React Hook Form, Zustand, TanStack Query y gráficas solo si justificadas. CI con GitHub Actions dentro de cuota gratuita, sin activar gasto.

```text
src/app/                 # rutas, layouts, api, error.tsx, not-found.tsx
src/features/            # auth, onboarding, dashboard, learning, speaking,
                         # listening, reading, writing, thinking, progress
src/shared/              # UI, types, utils, validations
src/server/              # services, repositories, errors, logger, ai
src/lib/                 # env, supabase adapters
supabase/migrations/     # al integrar persistencia
supabase/seed.sql
public/                  # recursos con licencia válida
tests/                  # unit, integration, e2e
docs/                   # fuente de verdad y ADRs
```
Crear directorios cuando se usen. Mantener contratos de servicios puros donde sea posible. No exponer proveedores server-only al cliente.

## Motor y tutor
- TOL Learning Engine: ejercicio versionado, tipo, instrucciones, objetivo, nivel, respuestas aceptables, pistas y feedback. Evaluadores deterministas para respuestas cerradas; abiertas sin regla fiable se marcan para revisión o tutor opcional.
- TOL Correction Engine: reglas explícitas con tests y explicación; no declarar incorrecta una variante desconocida. Diferenciar corrección gramatical y transcripción.
- Voice adapter: detección de capacidades, Web Speech API (STT/TTS), permiso explícito, detener micrófono al salir; fallback texto, y audio original pregrabado donde sea necesario. No sustituir una actividad auditiva por texto y luego afirmar que evaluó listening.
- AIProvider: generateResponse, correctText, availability (tipos estructurados, timeout y validación). MockProvider para pruebas; RulesProvider modo guiado; Cloudflare candidato servidor; Ollama opcional local; WebLLM/Transformers.js experimental en cliente. No depender de proveedores reales para tests.
- Flujo: UI → validar → motor local cuando apropiado → verificar elegibilidad/consentimiento, disponibilidad y cuota → proveedor opcional → validar respuesta → feedback; si falla, guiar sin IA y señalarlo. No almacenar audio por defecto. No evaluar pronunciación fonética con STT.

## Contrato inicial API
Éxito: `{ "success": true, "data": {}, "error": null }`.
Fallo: `{ "success": false, "data": null, "error": { "code": "VALIDATION_ERROR", "message": "Mensaje seguro", "requestId": "..." } }`.
Mantener códigos HTTP adecuados y validar payload; no retornar stack ni secretos. Contratos finales por endpoint cuando se implementen. No forzar este envelope a respuestas streaming/audio ni a flujos de auth externos.
