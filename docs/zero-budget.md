# Presupuesto y servicios candidatos
Presupuesto infraestructura y APIs: 0 COP. No comprar dominio, contratar suscripciones ni habilitar facturación. Coste de equipo/conectividad ya existentes no incluido. El uso de Codex para desarrollar está separado del presupuesto de ejecución del producto y sujeto a límites del plan del usuario; no utilizar API OpenAI de pago ni créditos adicionales.

| Candidato | Uso | Riesgo / validación pendiente |
|---|---|---|
| Next.js, TypeScript, Tailwind, npm | desarrollo | verificar versiones y licencias |
| GitHub / Projects / Actions | repositorio, Scrum, CI | cuotas y elegibilidad; CI local alternativa |
| Supabase Free | auth/PostgreSQL | límites, pausas, RLS, correo de confirmación/SMTP; probar autenticación pública sin pago |
| Cloudflare Workers Free + Workers AI | hosting/IA opcional | compatibilidad Next.js/OpenNext, CPU, cuota, modelos, términos/edad; nunca habilitar pago |
| Web Speech API | voz | compatibilidad, voces, posible transmisión externa, privacidad |
| Ollama | IA local opcional | RAM/CPU y licencia del modelo; no requiere para desarrollo |
| Transformers.js / WebLLM | IA local en navegador experimental | tamaño de modelo, WebGPU, batería, rendimiento, privacidad/licencia |
| Markdown, Vitest, Playwright | documentación y QA | ejecución local primero |

Referencias oficiales para comprobar al implementar: https://supabase.com/pricing ; https://supabase.com/docs/guides/auth ; https://developers.cloudflare.com/workers/platform/limits/ ; https://developers.cloudflare.com/workers-ai/platform/pricing/ ; https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/ ; https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API ; https://huggingface.co/docs/transformers.js/ ; https://webllm.mlc.ai/ ; https://ollama.com/ .
No tratar cifras antiguas como garantía; registrar fecha y condiciones verificadas en ADR. No abrir cuentas sin autorización, cumplir edad/consentimiento y condiciones de cada servicio.

## Protocolo de verificación y agotamiento

- Antes de adoptar un servicio, registra fecha, fuente oficial, unidad de cuota, límites de plan, compatibilidad, licencias, elegibilidad y comportamiento al agotarse. TOL-012 es el ticket para verificar esas condiciones.
- El Resource Manager reserva consumo atómicamente cuando sea posible, limita por usuario y globalmente, y aplica timeout y límites de tamaño. Define un límite interno menor o igual al cupo comprobado y detén las operaciones externas si no se puede validar la cuota. Usa métricas agregadas sin contenido privado.
- Al agotarse IA, continúa con reglas, pistas y actividades guiadas. Si voz falla, indica qué capacidad falta y ofrece práctica alternativa. Si falla persistencia, conserva solo progreso no sensible cuando sea seguro y muestra su estado. Si no hay hosting gratuito viable, mantén la demo local.
- Usa mocks para las pruebas. Evita conversaciones privadas y rotación de cuentas para eludir límites. Registra incidentes en [progreso](progress.md). Cualquier cambio de proveedor exige evidencia y autorización. El presupuesto de infraestructura y APIs se mantiene en 0 COP.
