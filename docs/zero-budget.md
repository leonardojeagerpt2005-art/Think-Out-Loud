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

## Resource Manager y fallback
Cuota global y por usuario en servidor, límites de tamaño/contexto, timeout, reserva atómica de consumo cuando exista, rechazo seguro si no puede verificarse cuota. Medir unidades reales del proveedor/modelo, no equiparar peticiones a neuronas. No probar con conversaciones privadas. No rotar cuentas para eludir límites. Mock local por defecto; reglas y actividades originales siguen funcionando si IA se agota. Si voz falla, mostrar explicación y alternativa; si DB no está disponible, modo local de práctica con sincronización explícita cuando sea viable. Si hosting gratuito no resulta viable, mantener demo local en vez de activar gasto. No prometer servicio gratuito ilimitado.
