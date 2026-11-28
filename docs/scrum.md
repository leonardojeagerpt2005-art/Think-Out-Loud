# Scrum individual y Pull Requests

GitHub aloja el código, la documentación y la revisión. El [Product Backlog](backlog.md) es el registro principal de estados, prioridades y alcance. El sprint conserva el objetivo y la selección de tickets. El [historial](progress.md) registra hechos, evidencias y aprobaciones por fecha.

## Flujo de trabajo

1. En *Planning*, elige un ticket que cumpla la Definition of Ready. Mantén un único ticket activo. Ajusta el alcance a la capacidad y registra cambios de prioridad en el backlog.
2. Antes de crear una rama, explica su propósito y pide autorización. Con el árbol limpio, actualiza la referencia con `git fetch origin refs/heads/develop:refs/remotes/origin/develop`. Crea la rama autorizada desde `origin/develop`. Usa `feature/<ticket>-<slug>`, `fix/<ticket>-<slug>` o `docs/<ticket>-<slug>` según el alcance.
3. Durante el sprint, registra avances y bloqueos en el historial. Ejecuta las comprobaciones del ticket. Usa commits convencionales en inglés y limita cada diff al alcance autorizado.
4. Publica solo en la rama autorizada. Abre el PR hacia `develop` con el ticket, alcance, criterios, pruebas, riesgos y deuda. Si la API está bloqueada, enlaza la comparación de GitHub y registra el estado real. Solicita autorización antes de fusionar. Reservar `main` para producción implica que cualquier promoción se realiza por PR autorizado.
5. En *Review*, demuestra el incremento o presenta el diff y evidencia documental. En *Retro*, registra un ajuste concreto al proceso o a la capacidad cuando sea necesario.

| Estado | Condición |
|---|---|
| To Do | Ticket priorizado o pendiente de cumplir Ready. |
| In Progress | Alcance autorizado, Ready cumplida y trabajo iniciado. |
| Code Review | Cambios y evidencias disponibles para revisar. El PR puede estar pendiente por una limitación registrada. |
| Done | Definition of Done satisfecha y aprobación humana registrada. |

## Definition of Ready

- El problema, resultado, tipo, alcance y fuera de alcance están descritos. El ticket tiene ID, prioridad y responsable.
- Los criterios especifican condiciones observables y cómo verificarlas. Los requisitos relevantes están enlazados.
- Las dependencias, riesgos, datos, presupuesto y permisos necesarios están identificados. La persona responsable autoriza el inicio y la rama cuando corresponda.

## Definition of Done

- Cada criterio tiene evidencia revisable. Se revisaron el diff, alcance y documentación, y se registraron comprobaciones reales y limitaciones.
- Los cambios de código pasan lint, typecheck, build y las pruebas pertinentes. Se comprueban accesibilidad, responsive, seguridad, estados y errores cuando aplican. Consulta [la estrategia de pruebas](data-quality.md#estrategia-de-pruebas). Los tickets documentales verifican enlaces, identificadores, coherencia y alcance del diff.
- El backlog, el historial y los ADR aplicables reflejan la entrega. El PR de tarea apunta a `develop` y la persona responsable aprueba su fusión y el cierre. Una excepción requiere aprobación explícita y registro en el historial.

## Plantillas de tickets

Todas incluyen ID, título, prioridad, responsable, alcance y fuera de alcance, requisitos relacionados, riesgos, dependencias, criterios, evidencia esperada y estado.

| Tipo | Campos específicos | Ejemplo de criterio verificable |
|---|---|---|
| Historia de usuario | Como [rol], quiero [acción], para [resultado]. | Dado un onboarding guardado, cuando el usuario vuelva a abrirlo, entonces se muestra el último paso guardado. Verificar con E2E de TOL-003. |
| Tarea técnica | Problema técnico, cambio, componentes afectados, validación y rollback si aplica. | Dada una copia limpia, cuando se ejecute `npm ci`, entonces finaliza con código 0 y el lockfile conserva su contenido. |
| Bug | Entorno y versión, pasos mínimos, resultado esperado y observado, impacto y evidencia sin datos reales. | Dado el escenario reproducido, cuando se aplique la corrección, entonces el resultado coincide con el esperado y pasa la prueba de regresión. |

Copia este bloque y completa los campos del tipo elegido de la tabla.

```markdown
## TOL-NNN — Título
- Tipo, prioridad, responsable y estado:
- Problema y resultado esperado:
- Alcance y fuera de alcance:
- Requisitos, dependencias y riesgos:
- Campos del tipo elegido:
- Criterios: dado [contexto], cuando [acción], entonces [resultado observable].
- Verificación: [comando, prueba o revisión] y [evidencia esperada].
```
