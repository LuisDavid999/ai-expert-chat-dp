# AI Expert Chat

Aplicación web Full Stack tipo chat con un asistente de IA especializado en **programación y desarrollo de software**.
Proyecto integrador de Ingeniería Web (Taller 2 + Proyecto IA).

- **Demo en producción:** https://ai-expert-chat-dp.vercel.app
- **Repositorio de despliegue:** Vercel publica desde la [copia personal](https://github.com/LuisDavid999/ai-expert-chat-dp) del `main` de la organización
- **Docente:** Juan Pablo Arango
- **Entrega:** domingo 29 de noviembre de 2026, 11:59 PM

## Integrantes

| Nombre | Rol principal | GitHub |
|---|---|---|
| Luis David Martínez Galindo (Dev A) | Autenticación, administración, despliegue | @LuisDavid999 |
| Paolo Stevan Martínez Cardona (Dev B) | Conversaciones, chat, asistente de IA | @paolomartine |

## Funcionalidades

- Landing page, registro, inicio de sesión y protección de rutas.
- Cambio de contraseña desde la página **Cuenta** y recuperación de contraseña olvidada por correo.
- Roles `ADMIN` y `USER`, validados en el backend.
- Chat con historial propio y eliminación de conversaciones.
- Asistente especializado mediante System Prompt configurable.
- Panel de administración: usuarios, roles, configuración del asistente y estadísticas.

## Stack

Next.js (App Router) · React · TypeScript · TailwindCSS · API Routes · Supabase (PostgreSQL + Auth) · Prisma · Gemini · Vercel.

## Requisitos previos

- Node.js 22
- Cuenta en Supabase y proyecto creado
- API key de Google AI Studio (Gemini)

## Instalación y ejecución local

```bash
git clone <URL-DEL-REPO>
cd ai-expert-chat
npm install
cp .env.example .env           # completar los valores (ver sección Variables de entorno)
npm run db:deploy              # crea las tablas
npm run db:seed                # crea el ADMIN y la configuración del asistente
npm run dev                    # http://localhost:3000
```

## Variables de entorno

Ver [.env.example](.env.example). **Nunca** subir `.env` ni claves reales al repositorio.

## Scripts

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm run lint` | Linter |
| `npm run db:deploy` | Aplicar las migraciones |
| `npm run db:seed` | Crear el ADMIN inicial |
| `npm run db:status` | Estado de las migraciones |
| `npm run db:studio` | Explorar la base de datos |

## Documentación

- [DESIGN.md](DESIGN.md): arquitectura, modelo de datos, API, proveedor de IA y System Prompt.
- [docs/PRD.pdf](docs/PRD.pdf): requisitos y reparto de tareas.
- [docs/PLAN.md](docs/PLAN.md): plan de desarrollo por fases.
- [docs/TESTING.md](docs/TESTING.md): evidencia de pruebas del asistente y de permisos.
- [CONTRIBUTING.md](CONTRIBUTING.md): flujo de trabajo en equipo.

## Despliegue

1. Aplicar la base de datos desde un equipo con el `.env` completo: `npm run db:deploy` y `npm run db:seed`.
2. En Vercel, importar el repositorio con el preset **Next.js** (comandos por defecto). La región (`pdx1`) está fijada en [vercel.json](vercel.json), cerca de la base de datos.
3. Antes del primer despliegue, agregar estas variables de entorno:

| Variable | Valor |
|---|---|
| `DATABASE_URL` | Transaction pooler (puerto 6543, `?pgbouncer=true`) |
| `DIRECT_URL` | Session pooler (puerto 5432) |
| `NEXT_PUBLIC_SUPABASE_URL` | URL del proyecto |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Clave publishable |
| `AI_PROVIDER` | `gemini` |
| `GEMINI_API_KEY` | Clave de Google AI Studio |

`SUPABASE_SERVICE_ROLE_KEY` y `SEED_ADMIN_*` solo las usa el seed: **no** se agregan en Vercel.

4. En Supabase, **Authentication → URL Configuration**: poner la URL de producción en *Site URL* y agregar `https://<tu-app>.vercel.app/api/auth/callback` en *Redirect URLs*.
5. Verificar en producción: registro, inicio de sesión, chat, borrado, panel de administración y que un USER no entra a `/admin`.

Las variables `NEXT_PUBLIC_*` se fijan al compilar: si cambian, hay que volver a desplegar.

### Actualizar producción

El repositorio de la organización es el principal. La copia que usa Vercel no se actualiza sola: después de cada unión a `main`, con el remoto `personal` configurado:

```bash
git remote add personal https://github.com/LuisDavid999/ai-expert-chat-dp.git   # solo la primera vez
git fetch origin
git push personal origin/main:main
```

## Credenciales de demostración

Las credenciales de las cuentas de demo (ADMIN y USER) se entregan al docente por un canal privado. No se publican en el repositorio.
