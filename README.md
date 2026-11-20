# AI Expert Chat

Aplicación web Full Stack tipo chat con un asistente de IA especializado en **[ESPECIALIDAD — completar]**.
Proyecto integrador de Ingeniería Web (Taller 2 + Proyecto IA).

- **Demo en producción:** [URL de Vercel — completar]
- **Docente:** Juan Pablo Arango
- **Entrega:** domingo 29 de noviembre de 2026, 11:59 PM

## Integrantes

| Nombre | Rol principal | GitHub |
|---|---|---|
| [Dev A] | Autenticación, administración, despliegue | @LuisDavid999 |
| [Dev B] | Conversaciones, chat, asistente de IA | @paolomartine |

## Funcionalidades

- Landing page, registro, inicio de sesión y protección de rutas.
- Roles `ADMIN` y `USER`, validados en el backend.
- Chat con historial propio y eliminación de conversaciones.
- Asistente especializado mediante System Prompt configurable.
- Panel de administración: usuarios, roles, configuración del asistente y estadísticas.

## Stack

Next.js (App Router) · React · TypeScript · TailwindCSS · API Routes · Supabase (PostgreSQL + Auth) · Prisma · [Proveedor de IA] · Vercel.

## Requisitos previos

- Node.js 20 o superior
- Cuenta en Supabase y proyecto creado
- API key del proveedor de IA elegido

## Instalación y ejecución local

```bash
git clone <URL-DEL-REPO>
cd ai-expert-chat
npm install
cp .env.example .env.local     # completar los valores (ver sección Variables de entorno)
npx prisma migrate dev         # crea las tablas
npx prisma db seed             # crea el usuario ADMIN inicial
npm run dev                    # http://localhost:3000
```

## Variables de entorno

Ver [.env.example](.env.example). **Nunca** subir `.env.local` ni claves reales al repositorio.

## Scripts

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm run lint` | Linter |
| `npm test` | Pruebas |
| `npx prisma studio` | Explorar la base de datos |

## Documentación

- [DESIGN.md](DESIGN.md): arquitectura, modelo de datos, API, proveedor de IA y System Prompt.
- [docs/PRD.pdf](docs/PRD.pdf): requisitos y reparto de tareas.
- [docs/PLAN.md](docs/PLAN.md): plan de desarrollo por fases.
- [docs/TESTING.md](docs/TESTING.md): evidencia de pruebas del asistente y de permisos.
- [CONTRIBUTING.md](CONTRIBUTING.md): flujo de trabajo en equipo.

## Despliegue

[Pasos de despliegue en Vercel y variables configuradas — completar]

## Credenciales de demostración

[Usuario ADMIN y USER de prueba — completar solo con cuentas de demo, nunca credenciales reales]
