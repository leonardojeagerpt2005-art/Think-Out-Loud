# Datos, seguridad, errores y calidad

## Modelo inicial candidato
- profiles (PK vinculada a auth.users), user_preferences, onboarding_progress (usuario único).
- levels → units → lessons → exercises; skills y exercise_types clasifican ejercicios. Contenido con versión, idioma y tipo; alternativas de respuesta y feedback. No revelar respuestas de evaluación cuando el diseño lo requiera.
- exercise_attempts (usuario, ejercicio, versión, resultado, fecha, idempotency key); user_progress (usuario/lección únicos, agregado recalculable).
- learning_errors (categoría, intento/usuario, explicación mínima); vocabulary, user_vocabulary, review_schedule posteriores.
- ai_sessions, ai_messages opcionales y mínimos, ai_usage (agregados por día/modelo/usuario); achievements, user_achievements posteriores.

PK/FK, NOT NULL, CHECK y UNIQUE según dominio; migraciones versionadas; seed reproducible con datos ficticios. Transacciones para intento y progreso, idempotencia al reintentar y evitar duplicados. UTC en almacenamiento, zona local para mostrar. RLS por propietario, contenido público solo lectura, privilegios mínimos. No almacenar contraseñas propias. Autorizar en servidor; credenciales privadas nunca al navegador. Separar local/pruebas/producción sin exceder cuota; evitar datos reales en desarrollo.

## Privacidad y seguridad
No conservar grabaciones por defecto; informar si el navegador o proveedor transmite audio a terceros. Minimizar transcripciones, no registrar conversaciones ni tokens, redactar logs. Consentimiento apropiado, eliminación de cuenta e historial, plazo de retención definido antes de beta. No pedir datos personales innecesarios. Verificar condiciones de edad, privacidad, uso educativo, licencias y consentimiento aplicable antes de activar cuentas/proveedores; cuando se requiera adulto responsable, cumplirlo, no eludirlo. Tutor limitado a educación, no solicitar contacto externo ni datos sensibles; respuestas seguras y fallback. HTTPS, validación de entrada/salida, rate limits, sesiones y controles de acceso. Revisar amenazas y dependencias antes del despliegue.

## Errores
| HTTP | Significado |
|---|---|
| 400/422 | Entrada malformada/validación |
| 401/403 | No autenticado/no autorizado |
| 404 | Recurso inexistente |
| 409 | Conflicto |
| 429 | Cuota o rate limit, reintento si procede |
| 500/503 | Fallo interno/proveedor no disponible |

Códigos de dominio: VALIDATION_ERROR, AI_QUOTA_EXCEEDED, AI_UNAVAILABLE, AI_INVALID_RESPONSE, MICROPHONE_DENIED, SPEECH_NOT_SUPPORTED, MODEL_LOAD_FAILED, DATABASE_UNAVAILABLE, STORAGE_LIMIT_REACHED. Mostrar acciones recuperables; timeout y reintentos limitados con backoff solo si son seguros. Guardar progreso pendiente localmente cuando sea apropiado sin datos sensibles y marcar no sincronizado; resolver conflictos e idempotencia al reconectar. Logs estructurados con requestId, código, fecha y contexto técnico no sensible. Error boundaries, not-found, loading/empty/error/success; evitar pantallas en blanco. No depender de monitorización de pago.

## Requisitos no funcionales
RNF-001 responsive; 002 modular; 003 privacidad; 004 accesibilidad; 005 errores; 006 pruebas; 007 documentación; 008 Git; 009 rendimiento/observabilidad; 010 control IA; 011 integridad; 012 compatibilidad de navegadores definida mediante pruebas; 013 presupuesto cero; 014 sin servicios de pago obligatorios; 015 proveedor intercambiable; 016 ejercicios sin IA; 017 controlar cuotas; 018 minimizar datos; 019 mocks; 020 sin cobros automáticos; 021 degradación controlada; 022 verificar condiciones, edad y licencias.

## Definition of Done
Criterios de aceptación verificados, lint/typecheck/build y pruebas pertinentes ejecutados y registrados, estados UI y validación/seguridad revisados, documentación actualizada, responsive y accesibilidad comprobados cuando aplican, diff revisado y PR cuando exista flujo remoto. No declarar Done si hay bloqueo o evidencia faltante; reportar revisión propia vs revisión humana. Test unitario para reglas, integración para persistencia/autorización, E2E para flujo principal; mocks para IA y voz, casos de cuota, red, denegación y respuestas inválidas.
