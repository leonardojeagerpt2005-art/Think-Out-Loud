# Registro de progreso

## 2026-11-28 — Handoff inicial

Instantánea histórica previa a la inicialización y a la verificación del remoto.
- Se preparó documentación de producto, arquitectura, requisitos, presupuesto cero, backlog y reglas de Codex.
- No se ha creado código de aplicación ni ejecutado comandos de instalación, pruebas o despliegue. No hay servicios externos conectados ni repositorio remoto verificado.
- TOL-005: borrador pendiente de revisión; TOL-001: To Do.
- Siguiente: abrir carpeta en Codex y ejecutar únicamente TOL-001 usando START-CODEX.md.
- Bloqueos/riesgos pendientes: capacidad real, versión de Node, compatibilidad de voz, elegibilidad de terceros, cuotas y auth pública.

## 2026-11-28 — TOL-001 · Code Review

Instantánea histórica previa a la publicación en `develop` y a la aprobación del cierre.

- Base local en Next.js 16.4.6 con App Router, React 19.3.1, TypeScript estricto, Tailwind 4 y lockfile de npm. Portada en español con las cinco habilidades, organizada en `src/app/` y `src/features/landing/`. El README documenta ejecución y estrategia de ramas. La app funciona sin variables de entorno ni servicios externos, con coste de infraestructura y APIs de 0 COP.
- Entorno comprobado: Node.js 24.22.3, npm 11.19.1 y Git 2.56.1. Se conservó la rama local existente `work`. Git ignora `.env.local` y permite versionar `.env.example`.
- `npm ci`, `npm run lint`, `npm run typecheck` y `npm run build` finalizaron correctamente. `npm run dev` sirvió `/` con HTTP 200. Chromium mostró las cinco habilidades, con una, dos y tres columnas a 320, 768 y 1280 px, sin desbordamiento horizontal. Tab y Enter activaron el enlace a habilidades y movieron el foco a su encabezado.
- ESLint 10 generó advertencias de dependencias porque varios plugins de Next.js declaran compatibilidad hasta ESLint 9. Se fijó ESLint 9.39.5, que npm marca como fuera de soporte. Conviene revisar la actualización cuando los plugins declaren compatibilidad. El aviso de lint en PostCSS se resolvió con una exportación nombrada localmente.
- Next.js añadió un bloque a `AGENTS.md` al iniciar. Se restauró el archivo original y se configuró `agentRules: false`. Chromium requirió un perfil temporal y `--no-sandbox` para la prueba contra el servidor local porque la instalación del entorno carece de un sandbox utilizable. Se ajustó la comprobación de desbordamiento para comparar el ancho del contenido con el ancho útil, que excluye la barra de desplazamiento.
- Revisión propia y criterios comprobados. Pendientes la revisión humana y el PR remoto cuando se autorice. Commit sugerido: `chore: initialize Think Out Loud project (TOL-001)`. Siguiente tarea sugerida: TOL-005, Documentación y Scrum.

## Plantilla para cada tarea
Fecha / ticket / estado / archivos / comandos y resultados / criterios comprobados / pendientes / decisiones / siguiente tarea. No registrar datos privados ni secretos.

## 2026-11-28 — Cierre de TOL-001

- Aprobación humana explícita para cerrar TOL-001 sobre `c2a99aa` en `develop`. Se verificaron los ocho criterios. El Product Backlog queda en `Done` en este cambio documental.
- Se aprobó una excepción única al requisito de PR por tratarse de la inicialización y estar ya integrada en `develop`. El cierre carece de PR asociado y no requiere un PR hacia `main`.
- Revisión final registrada. Pasaron `npm ci`, lint, typecheck, build, auditorías npm completa y de producción, y smoke de producción local con HTTP 200 tras el reintento inicial. Chromium comprobó las cinco habilidades, los anchos de 320, 768 y 1280 px, y navegación por Tab y Enter. La API de PR respondió `Forbidden`.

## Registro de riesgos

| ID | Riesgo | Mitigación y seguimiento |
|---|---|---|
| RISK-001 | Los servicios gratuitos pueden variar en cuotas, elegibilidad y condiciones. | Verificar fuentes y fallback en TOL-012 y TOL-016 antes de activar terceros. |
| RISK-002 | La voz depende de navegador, permisos y tratamiento de audio. | Validar compatibilidad, privacidad y alternativa de texto en TOL-015 y TOL-019. |
| RISK-003 | El onboarding y la persistencia pública requieren revisar privacidad y controles de acceso. | Verificar con datos ficticios en TOL-008, TOL-011 y TOL-027. |

## Registro de deuda técnica

| ID | Deuda abierta | Seguimiento |
|---|---|---|
| DEBT-001 | ESLint 9.39.5 está fuera de soporte. | Planificar actualización cuando exista una combinación compatible. |
| DEBT-002 | ESLint 10 supera el rango declarado por varios plugins de Next.js. | Validar dependencias y lint en un ticket autorizado. |
| DEBT-003 | Chromium en Codex Cloud requirió perfil temporal y `--no-sandbox` para el smoke local. Cobertura limitada a Chromium y sin suite E2E versionada. | Revisar ejecución aislada y cobertura de E2E en TOL-028. |
| DEBT-004 | El acceso a la API de Pull Requests devolvió `Forbidden`. | Usar la comparación web de GitHub para el flujo manual cuando corresponda. |

## 2026-11-28 — TOL-005 · Code Review

- Inicio y rama autorizados. La actualización inicial de Git dejó `develop` solo en `FETCH_HEAD` por la configuración del remoto. Un fetch con refspec explícito actualizó `origin/develop` y la rama se creó desde `c2a99aa`.
- Documentación consolidada sobre Scrum, agentes, entornos, arquitectura, ADR, trazabilidad, pruebas, errores, datos, presupuesto, riesgos y deuda. Los resultados de esta entrega se limitan a la revisión documental. Pendientes la revisión humana y el merge autorizado.
- Verificación documental: 12 documentos revisados, 53 referencias internas con destinos y anclas válidos, 43 requisitos únicos con trazabilidad y 29 tickets reconocidos. Los 14 criterios de ambos tickets están registrados en el sprint. La revisión de los 12 archivos del diff y el escaneo de patrones comunes de credenciales no hallaron credenciales. `git diff --check` pasó y el diff contiene exclusivamente Markdown.
- Las nueve referencias externas de presupuesto devolvieron código 56 de curl sin respuesta HTTP desde Codex Cloud. Se conserva su verificación pendiente para TOL-012. No se ejecutaron pruebas de aplicación para TOL-005 porque el cambio es documental.
- El commit documental `1195aa6` se publicó en la rama autorizada. `gh pr create` hacia `develop` recibió `Forbidden` de la API GraphQL. La creación del PR queda pendiente mediante la [comparación en GitHub](https://github.com/leonardojeagerpt2005-art/Think-Out-Loud/compare/develop...docs/TOL-005-documentation-scrum?expand=1).

## 2026-11-28 — Cierre de TOL-005

- Aprobación humana confirmada. El [PR #1](https://github.com/leonardojeagerpt2005-art/Think-Out-Loud/pull/1) se integró manualmente hacia `develop` en `ac79fab`. El commit remoto incluye `33ac65c` en su historial y su árbol coincide con el de la entrega revisada.
- Se registra `Done` en el Product Backlog. Las evidencias documentales quedaron en la entrada anterior de TOL-005.

## 2026-11-28 — TOL-006 · Code Review

- Rama autorizada desde `origin/develop` en `ac79fab`. La ruta compone la vista de `features/landing` mediante `@/*`. Se documentaron las responsabilidades futuras de `shared`, `server` y `lib` sin crear carpetas vacías. El ADR-002 queda pendiente de revisión.
- `npm ci`, `npm run lint`, `npm run typecheck`, `npm run build` y `git diff --check` pasaron. `npm audit` devolvió cero vulnerabilidades antes y después. npm mantiene el aviso conocido de ESLint 9.39.5. El manifiesto y el lockfile conservan su contenido.
- La portada compilada devolvió HTTP 200 antes y después. Chromium comprobó las cinco habilidades, Tab y Enter con foco en el encabezado de destino y el diseño sin desbordamiento a 320, 768 y 1280 px. El HTML de `main` y las tres capturas coincidieron byte a byte. La prueba local usó el perfil temporal y la configuración de Chromium descritos en DEBT-003. La cobertura se limita a ese navegador y esos tamaños.
- TypeScript resolvió las importaciones locales y el alias. El grafo no tiene ciclos ni fronteras cliente en la portada. Se revisaron el diff y los patrones de credenciales. El refactor conserva el coste de 0 COP.
- La revisión del diff preparado detectó espacios finales de Markdown en el ADR. Se cambiaron esos metadatos a una lista y la comprobación pasó al repetirla.
- El commit `6b1bc7f` se publicó en la rama autorizada. La API GraphQL devolvió `Forbidden` al intentar abrir el PR hacia `develop`. Queda disponible la [comparación en GitHub](https://github.com/leonardojeagerpt2005-art/Think-Out-Loud/compare/develop...feature/TOL-006-modular-architecture?expand=1).
