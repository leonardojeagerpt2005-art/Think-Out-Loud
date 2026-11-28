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
