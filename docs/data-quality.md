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

### Manejo y protección de datos

1. Recoge solo datos necesarios para el propósito de cada flujo. Usa datos ficticios en desarrollo y pruebas.
2. Valida forma, tamaño, tipos y valores en el servidor antes de procesar. Deriva la identidad de la sesión y verifica autorización y propiedad en cada operación. Valida también la salida de terceros.
3. Conserva credenciales en configuración privada del entorno. `.env.example` documenta nombres y valores ficticios. `.env.local` queda ignorado. Una variable `NEXT_PUBLIC_*` debe considerarse pública.
4. Mantén datos de producción aislados, aplica HTTPS y revisa privilegios y retención antes de beta. Prueba eliminación y recuperación controlada cuando exista persistencia.
5. Registra únicamente identificadores de petición, códigos y metadatos técnicos. Redacta valores privados y evita capturar audio, conversaciones o secretos.

## Errores
| HTTP | Significado |
|---|---|
| 400/422 | Entrada malformada/validación |
| 401/403 | No autenticado/no autorizado |
| 404 | Recurso inexistente |
| 409 | Conflicto |
| 429 | Cuota o rate limit, reintento si procede |
| 500/502/503 | Fallo interno, respuesta inválida de proveedor o servicio no disponible |

El siguiente catálogo es propuesto. La portada estática actual carece de endpoints de negocio.

| Código | Condición | Respuesta o recuperación |
|---|---|---|
| `VALIDATION_ERROR` | Entrada inválida | 400 o 422 y errores de campos seguros. |
| `AI_QUOTA_EXCEEDED` | Límite de IA alcanzado | 429 y alternativa guiada. |
| `AI_UNAVAILABLE` | Proveedor de IA temporalmente inaccesible | 503 y alternativa guiada. |
| `AI_INVALID_RESPONSE` | Respuesta de IA fuera del contrato | 502 y alternativa guiada. |
| `MICROPHONE_DENIED` | Permiso de micrófono denegado | Mostrar opción de practicar con texto. |
| `SPEECH_NOT_SUPPORTED` | Capacidad de voz ausente | Explicar la limitación y ofrecer alternativa. |
| `MODEL_LOAD_FAILED` | Fallo al cargar un modelo local | Continuar con el modo guiado. |
| `DATABASE_UNAVAILABLE` | Persistencia temporalmente inaccesible | 503. Indicar si hay cambios pendientes de sincronización. |
| `STORAGE_LIMIT_REACHED` | Cuota de almacenamiento alcanzada | 503 para cuota del servicio. Aplicar la alternativa de presupuesto cero. |

Aplica timeout y reintentos limitados solo para operaciones seguras. Protege intentos reintentados con idempotencia y señala cualquier progreso pendiente de sincronizar. El [contrato de API](architecture.md#contrato-inicial-api) define el formato HTTP.

## Estrategia de pruebas

| Nivel | Cobertura prevista | Evidencia de aprobación |
|---|---|---|
| Unitaria | Validación, evaluadores deterministas, variantes, feedback, cuota y selección de fallback. | Casos válidos, inválidos y de borde con entradas ficticias y resultados comprobables. |
| Integración | Contratos HTTP, persistencia, RLS, propiedad, idempotencia, cuota y adaptadores simulados. | Casos de éxito, acceso denegado, red, validación, latencia y respuestas inválidas. |
| E2E | Flujos de registro, onboarding, actividad, feedback y progreso, además de teclado, viewport y fallos recuperables. | Navegación con datos ficticios y aserciones de comportamiento. Voz e IA usan mocks salvo pruebas de compatibilidad autorizadas. |

Hoy TOL-001 cuenta con lint, tipos, build y smoke de portada. Los niveles y herramientas para funcionalidades futuras se incorporan cuando el ticket los necesita. Registra comandos, resultados, fallos, omisiones y entorno en el historial.

Consulta [la matriz de requisitos](product.md#matriz-de-trazabilidad) y la [Definition of Done](scrum.md#definition-of-done).
