# Visión y requisitos de producto — borrador v0.1
Fecha de inicio: 2026-11-28. Nombre provisional: Think Out Loud (TOL). Lema: Don't just learn English. Think in English. Validar marca/dominio antes de comercializar.

## Problema y público
Estudiantes que pueden memorizar vocabulario pero tienen dificultad para reaccionar y comunicarse sin traducir constantemente. Niveles proyectados Pre-A1 a C2; MVP A1, interfaz y explicaciones en español con contenido inglés y ayudas graduadas. Thinking es un enfoque pedagógico propio, no una competencia oficial adicional del MCER. No prometer fluidez ni certificación automática.

## Métodos
| Habilidad | MVP | Evolución |
|---|---|---|
| Speaking | Conversación guiada por turnos, speak & correct, transcripción y feedback textual | Shadowing, descripción de imágenes, entrevistas, roleplay cotidiano, conversación libre, evaluación de pronunciación validada |
| Listening | Escuchar y elegir, dictado con repetición y velocidad ajustable | Audio detective, historias con decisiones, acentos, palabras faltantes |
| Reading | Lectura interactiva, comprensión, ordenar frases | Aventuras, word detective, diccionario personal, tarjetas de vocabulario |
| Writing | Sentence builder, fix the mistake, respuesta corta | Diario, historias, reformulación, correos, writing coach |
| Thinking | Describir objetos/acciones, responder en inglés con pistas opcionales; voz o texto | Narrar experiencias, resolver problemas, argumentar, desafíos espontáneos |

En cada actividad: objetivo, ejemplo original, intento, retroalimentación explicada, opción de reintentar y progreso. Tolerar variantes válidas, no penalizar acentos ni adivinar fonemas desde STT. A1: unidad inicial de rutinas y presentaciones con contenidos revisables. Nivel autoseleccionado; prueba diagnóstica avanzada queda después. Onboarding inicial de seis pasos: bienvenida, nivel, objetivo, tutor, dashboard y primera misión; avanzar, retroceder, omitir, recuperar estado y reabrir desde configuración. Permiso de micrófono solo al iniciar una actividad de voz.

## Requisitos funcionales
| ID | Requisito | Prioridad |
|---|---|---|
| RF-001 | Registro seguro | MVP |
| RF-002 | Login/logout | MVP |
| RF-003 | Recuperar acceso según método de autenticación | MVP |
| RF-004 | Onboarding interactivo persistente | MVP |
| RF-005 | Elegir nivel inicial | MVP |
| RF-006 | Dashboard, ruta y progreso | MVP |
| RF-007 | Acceso a lecciones | MVP |
| RF-008 | Speaking guiado con alternativa escrita | MVP |
| RF-009 | Listening con audio y dictado | MVP |
| RF-010 | Reading interactivo | MVP |
| RF-011 | Writing y correcciones controladas | MVP |
| RF-012 | Think Out Loud Mode | MVP |
| RF-013 | Guardar intentos y progreso | MVP |
| RF-014 | Tutor por turnos, generativo solo si es elegible/disponible | MVP |
| RF-015 | Explicación de errores y pistas | MVP |
| RF-016 | Diccionario personal | posterior |
| RF-017 | Error Notebook, categorías de errores y repaso | posterior |
| RF-018 | XP, logros y rachas sin penalización | posterior |
| RF-019 | Ruta adaptativa/repetición espaciada | posterior |
| RF-020 | Administración de contenido | posterior; MVP contenido versionado |
| RF-021 | Eliminar historial y cuenta/datos | MVP público |

## Diseño y alcance
Identidad provisional: oscuro, morado, blanco, colores por habilidad; contraste accesible y responsive. Dashboard con ruta, progreso por habilidad, tutor y acceso a módulos. MVP con contenido original, una unidad A1, cinco habilidades y modo guiado independiente de IA. Fuera de alcance: C2 completo, voz en tiempo real, app nativa, gamificación avanzada, certificación, pagos, analítica invasiva. Validar hipótesis con pruebas de usuarios voluntarios y datos mínimos. Métricas propuestas: finalización de primera actividad, intentos con feedback y recuperación ante fallos; sin afirmar que miden fluidez.

## Requisitos no funcionales

Los identificadores se mantienen estables. La matriz define la comprobación observable y el ticket responsable de aportar evidencia.

| ID | Requisito |
|---|---|
| RNF-001 | Diseño responsive sin pérdida de contenido. |
| RNF-002 | Módulos con límites claros entre interfaz, dominio y proveedores. |
| RNF-003 | Privacidad, consentimiento y derecho a eliminación según el flujo. |
| RNF-004 | Acceso por teclado, foco visible, semántica y controles de audio accesibles. |
| RNF-005 | Errores tipados, mensajes seguros y recuperación aplicable. |
| RNF-006 | Validaciones de calidad y pruebas pertinentes con evidencia. |
| RNF-007 | Documentación coherente y enlaces verificables. |
| RNF-008 | Trazabilidad Git, autorización y revisión humana. |
| RNF-009 | Rendimiento y observabilidad con datos técnicos mínimos. |
| RNF-010 | Uso de IA controlado y explícito para el estudiante. |
| RNF-011 | Integridad de datos e idempotencia al reintentar. |
| RNF-012 | Compatibilidad de navegadores documentada con evidencia. |
| RNF-013 | Presupuesto de infraestructura y APIs de 0 COP. |
| RNF-014 | Desarrollo y práctica guiada sin servicios de pago obligatorios. |
| RNF-015 | Proveedores intercambiables mediante contratos. |
| RNF-016 | Ejercicios cerrados y modo guiado independientes de IA. |
| RNF-017 | Límites de consumo globales y por usuario. |
| RNF-018 | Minimización de datos y grabaciones efímeras por defecto. |
| RNF-019 | Mocks explícitos y suites independientes de proveedores reales. |
| RNF-020 | Sin facturación ni cobros automáticos. |
| RNF-021 | Recuperación y degradación controladas. |
| RNF-022 | Condiciones, edad y licencias verificadas antes de activar terceros. |

## Matriz de trazabilidad

Los tickets enlazan requisitos con historias o tareas del [Product Backlog](backlog.md). Cada fila indica el tipo de prueba o revisión y el resultado verificable. **Planificada** indica cobertura futura. **Parcial** indica evidencia limitada a la portada, al entorno local o a este PR. Consulta [la estrategia](data-quality.md#estrategia-de-pruebas) y [el historial](progress.md) para los resultados ejecutados.

| Requisitos | Tickets | Prueba o revisión esperada | Evidencia |
|---|---|---|---|
| RF-001 | TOL-002, TOL-011 | Integración. Registro válido y duplicado con mensajes seguros. | Planificada |
| RF-002, RF-003 | TOL-009, TOL-011 | E2E. Inicio, cierre y recuperación con tokens inválidos o expirados rechazados. | Planificada |
| RF-004, RF-005 | TOL-003 | E2E. Seleccionar nivel, navegar, omitir y retomar el paso guardado. | Planificada |
| RF-006 | TOL-023 | E2E. Completar un ejercicio actualiza el progreso mostrado. | Planificada |
| RF-007 | TOL-017, TOL-023 | Integración y E2E. Abrir una lección versionada desde la ruta. | Planificada |
| RF-008 | TOL-004, TOL-019 | E2E con mock. Turno hablado y alternativa escrita si se deniega permiso. | Planificada |
| RF-009 | TOL-025 | E2E. Reproducir, repetir y responder un dictado. | Planificada |
| RF-010, RF-011 | TOL-018, TOL-024 | Unitaria y E2E. Leer, responder y obtener corrección explicada que admite variantes válidas. | Planificada |
| RF-012 | TOL-026 | E2E. Resolver un reto con pista opcional y respuesta escrita o hablada. | Planificada |
| RF-013 | TOL-007, TOL-023 | Integración. Repetir un intento con la misma clave no duplica progreso. | Planificada |
| RF-014 | TOL-004, TOL-013, TOL-020, TOL-021 | Integración. Tutor por turnos, elegibilidad y fallback por cuota o fallo. | Planificada |
| RF-015 | TOL-017, TOL-018 | Unitaria. Devolver pista y explicación para respuestas conocidas. | Planificada |
| RF-016, RF-017, RF-018 | TOL-029 | E2E. Guardar vocabulario, consultar errores y mostrar logros sin penalización. | Planificada |
| RF-019, RF-020 | Pendiente de ticket posterior | Propuesta de prueba. Adaptar el repaso y versionar contenido con permisos. | Sin ticket asignado |
| RF-021 | TOL-027 | Integración y E2E. El usuario elimina sus datos y no puede eliminar los de otra persona. | Planificada |
| RNF-001, RNF-004, RNF-012 | TOL-001, TOL-015, TOL-028 | Chromium y E2E. Viewports, teclado y compatibilidad de audio por navegador. | Parcial |
| RNF-002 | TOL-001, TOL-006 | Revisión del árbol y dependencias entre módulos. | Parcial |
| RNF-003, RNF-018 | TOL-019, TOL-027 | Integración. Sin persistencia de audio por defecto y eliminación verificada. | Planificada |
| RNF-005, RNF-021 | TOL-010, TOL-019, TOL-021 | Integración. Errores seguros y práctica disponible ante fallo de proveedor. | Planificada |
| RNF-006 | TOL-001, TOL-028 | Calidad local y E2E del flujo principal. | Parcial |
| RNF-007, RNF-008 | TOL-005 | Revisar enlaces, IDs, autorizaciones y evidencia de PR y aprobación. | Parcial |
| RNF-009 | TOL-010, TOL-028 | Revisar tiempos y logs; validar umbrales en la definición del ticket. | Planificada |
| RNF-010, RNF-017 | TOL-004, TOL-020 | Integración. Denegar consumo sobre cuota y mostrar modo activo. | Planificada |
| RNF-011 | TOL-007, TOL-023 | Integración. Reintentos, transacción y restricciones de propiedad. | Planificada |
| RNF-013, RNF-014, RNF-020, RNF-022 | TOL-001, TOL-012, TOL-016, TOL-028 | Verificar dependencias, plan gratuito, elegibilidad, licencias y facturación antes de activar. | Parcial |
| RNF-015, RNF-019 | TOL-013, TOL-014 | Correr la suite con mock y sustituir el adaptador sin cambios en el dominio. | Planificada |
| RNF-016 | TOL-017, TOL-021 | Unitaria y E2E. Resolver una actividad cerrada sin proveedor. | Planificada |
