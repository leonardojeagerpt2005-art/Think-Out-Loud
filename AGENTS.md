# AGENTS.md — Think Out Loud (TOL)

Trabaja una tarea a la vez. La misión y el alcance están en [producto](docs/product.md). Prioriza soluciones simples, mantenibles, seguras y gratuitas. Evita sobreingeniería y cambios de funcionalidad fuera del ticket. Mantén código, commits y nombres técnicos en inglés, y documentación y explicaciones en español.

## Antes de trabajar en Codex Cloud

- Usa GitHub como fuente principal. Inspecciona el árbol local, las ramas remotas, las dependencias y el ticket. Protege el trabajo previo y conserva los cambios del usuario.
- Lee [producto](docs/product.md), [arquitectura](docs/architecture.md), [datos y calidad](docs/data-quality.md), [presupuesto](docs/zero-budget.md), [backlog](docs/backlog.md), el [sprint vigente](docs/sprints/sprint-01.md), los [ADR](docs/architecture.md#decisiones-arquitectónicas) y el [progreso](docs/progress.md). Presenta un plan breve con alcance, archivos y riesgos.
- El agente puede inspeccionar, proponer, editar y comprobar dentro del alcance autorizado. Registra los comandos y los resultados reales, incluidas advertencias, limitaciones y pruebas pendientes. Nunca inventes pruebas ni PRs. Distingue funcionalidades implementadas, propuestas y verificadas.
- La persona responsable autoriza ramas, merges y despliegues, y aprueba el cierre de tickets. Codex es una herramienta de desarrollo. El tutor de producción tiene sus propios controles.

## Git y Scrum

- `main` está reservada para producción. Nunca hagas push directo a `main`. `develop` es la rama de integración.
- Toda rama nueva parte de `origin/develop` actualizada. Solicita autorización antes de crearla y explica su propósito. Los Pull Requests de tareas tienen como destino `develop`. Haz push solo a destinos autorizados y nunca fuerces un push. Solicita autorización antes de hacer merge.
- Sigue el [flujo Scrum](docs/scrum.md). Mantén al día el [Product Backlog](docs/backlog.md) y el [historial de progreso](docs/progress.md). Reserva `Done` para tickets verificados y aprobados por una persona. Registra las decisiones arquitectónicas mediante ADR.

## Ingeniería y seguridad

- Usa Next.js App Router, TypeScript estricto y Tailwind. Mantén la UI, la lógica de negocio y los adaptadores separados según la [arquitectura](docs/architecture.md). Valida en los límites, maneja errores tipados y contempla estados de carga, error, vacío y éxito según el flujo.
- Prioriza teclado, controles de audio accesibles, diseño responsive y errores recuperables. Usa contenido original o con licencia compatible.
- Obtén feedback de reglas deterministas cuando sean suficientes. Ofrece alternativas guiadas para voz e IA. Identifica los mocks y evita presentar transcripción como evaluación de pronunciación.
- Nunca expongas credenciales ni las guardes en código, logs, commits o variables públicas. Sigue las [reglas de datos y privacidad](docs/data-quality.md), incluido el tratamiento de menores, el consentimiento y la minimización de audio y conversaciones.
- El presupuesto de infraestructura y APIs es de **0 COP**. No contrates servicios ni actives facturación. Antes de activar terceros, verifica condiciones, autorización y alternativas en [presupuesto cero](docs/zero-budget.md).
