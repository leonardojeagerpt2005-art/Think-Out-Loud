# Arquitectura

## Base implementada

TOL-001 estableció Next.js App Router, TypeScript estricto, Tailwind y ESLint. TOL-006 aplica la estructura por funcionalidad a la portada. `src/app/page.tsx` compone la ruta estática con `LandingPage`. `src/features/landing/` contiene la vista y los datos de las cinco habilidades.

## Responsabilidades y dependencias

| Módulo | Responsabilidad |
|---|---|
| `app` | Rutas, layouts, estilos globales y composición. Los futuros route handlers adaptan peticiones al dominio. |
| `features` | Interfaz y reglas de cada funcionalidad. La UI usa datos o resultados de su dominio, sin acceder directamente a proveedores. |
| `shared` | UI, tipos y utilidades reutilizables independientes de funcionalidades y de infraestructura. |
| `server` | Servicios, acceso a datos y operaciones exclusivas del servidor. |
| `lib` | Utilidades y adaptadores de infraestructura sin lógica de negocio. Los clientes con credenciales se usan desde el servidor. |

La dirección parte de `app` hacia `features`, y ambas capas pueden usar `shared`. La composición del lado servidor puede invocar `server`, que puede usar adaptadores de `lib` y contratos reutilizables. Las capas inferiores no importan rutas ni vistas. Evita dependencias cruzadas entre funcionalidades y ciclos, incluidas las importaciones transitivas. `shared`, `server` y `lib` se crearán cuando exista su primer uso real.

## Convenciones de código e importaciones

- Usa nombres técnicos en inglés, archivos en kebab-case, componentes en PascalCase y variables y funciones en camelCase. Mantén los nombres que requiere App Router, como `page.tsx` y `layout.tsx`.
- Usa importaciones relativas dentro de cada funcionalidad y el alias `@/*` → `src/*` entre módulos. Importa los símbolos directamente de su archivo.
- Mantén Server Components por defecto. Usa `"use client"` en el componente interactivo más pequeño que necesite estado, eventos o APIs del navegador. Su árbol de importaciones debe ser compatible con el cliente. Pasa datos serializables desde el servidor y declara los módulos con secretos o acceso a datos como exclusivos del servidor al introducirlos.

## Entornos

| Entorno | Configuración y uso |
|---|---|
| Local | Node.js 24 y npm 11. Instala con `npm ci` y ejecuta `npm run dev`. La portada funciona sin variables. Para comprobar la compilación local, usa `npm run build` y `npm start`. |
| Codex Cloud | Checkout aislado vinculado a GitHub. Comprueba la rama remota, sigue [el flujo Scrum](scrum.md) y ejecuta los mismos scripts locales. Registra restricciones de red o navegador en [progreso](progress.md). |
| Producción | Propuesta pendiente de validación y autorización. `main` se reserva para producción y el despliegue debe cumplir [presupuesto cero](zero-budget.md) y las reglas de [seguridad y datos](data-quality.md). |

## Arquitectura propuesta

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

## Decisiones arquitectónicas

- [ADR-001 — Decisiones iniciales](decisions/ADR-001-initial-architecture.md). La base local se verificó en TOL-001. Las opciones de proveedores siguen pendientes.

- [ADR-002 — Límites de la arquitectura modular](decisions/ADR-002-modular-architecture.md). Documenta la separación aplicada en TOL-006.

Para una decisión significativa, crea `docs/decisions/ADR-NNN-slug.md` con fecha, estado (*Proposed*, *Accepted* o *Superseded*), contexto, alternativas, decisión, consecuencias y evidencia. Enlaza el ticket y el ADR reemplazado cuando corresponda. Agrega la referencia a este índice y registra el avance en [progreso](progress.md).
