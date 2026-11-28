# ADR-001 — Decisiones iniciales (propuestas, pendientes de validación)
- Monolito modular Next.js/TypeScript/Tailwind en lugar de microservicios: velocidad y menor operación; vigilar compatibilidad del despliegue.
- PostgreSQL/Supabase candidato en lugar de persistencia propia de producción: relaciones, RLS y auth; validar cuotas, correo y elegibilidad.
- Presupuesto cero obligatorio; Cloudflare gratuito candidato en lugar de planes de pago; fallback a demo local si no es viable.
- IA híbrida con motor determinista, mock y proveedor opcional: menor dependencia y coste, pero cobertura de correcciones limitada; distinguir modos.
- Web Speech API candidato para prototipo: menor coste, compatibilidad y privacidad variables; alternativa accesible y prueba de calidad.
- A1 primero, una unidad, no todos los niveles: entrega temprana; no afirmar que equivale a certificación.
Registrar cambios en nuevos ADRs con contexto, alternativas, decisión, consecuencias, fecha y evidencias. No marcar opciones de proveedor como verificadas antes de probarlas.
