# Think-Out-Loud

Plataforma web para aprender inglés practicando Speaking, Listening, Reading, Writing y Thinking Out Loud. La primera entrega presenta las cinco habilidades. La unidad A1 se desarrollará en los siguientes tickets.

## Desarrollo local

Requiere Node.js 24 y npm 11. La aplicación funciona sin variables de entorno. El archivo `.env.example` documenta la configuración y Git ignora `.env.local`.

```bash
npm ci
npm run dev
```

Abre [localhost:3000](http://localhost:3000) en el navegador.

| Comando | Qué comprueba o ejecuta |
|---|---|
| `npm run lint` | ESLint con las reglas de Next.js y TypeScript |
| `npm run typecheck` | Generación de tipos de rutas y chequeo estricto de TypeScript |
| `npm run build` | Compilación de producción |
| `npm start` | Servidor de producción local después de compilar |

Las rutas y estilos globales están en `src/app/`. El contenido de la portada está en `src/features/landing/`.

## Flujo de trabajo

`main` es la rama estable, `develop` es la rama de integración y `feature/<ticket>-<slug>` identifica el trabajo de cada ticket. Los cambios remotos y las solicitudes de incorporación se realizan con autorización.

Consulta [el Sprint 01](docs/sprints/sprint-01.md) y [el registro de progreso](docs/progress.md).
