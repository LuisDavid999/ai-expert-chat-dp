# ADR 0001 — Stack y arquitectura

**Estado:** aceptado · **Fecha:** 2026-11-19 · **Actualizado:** 2026-11-29

## Contexto
Chat Full Stack con autenticación, roles, historial y asistente de IA. Equipo de 2 personas, 10 días, despliegue en Vercel, stack obligatorio Next.js + Tailwind + Supabase/PostgreSQL.

## Decisiones

| Tema | Decisión | Motivo | Alternativa descartada |
|---|---|---|---|
| Framework | Next.js App Router + TypeScript | Obligatorio; un solo repo para UI y API; tipos compartidos | Backend separado: más infraestructura sin beneficio |
| Autenticación | Supabase Auth con cookies (`@supabase/ssr`) | Evita implementar hashing y sesiones; funciona con middleware | JWT propio: más código y más riesgo |
| Roles | Columna `role` en `profiles`, verificada en el servidor en cada petición | Cambiar un rol surte efecto de inmediato | Rol en el token: queda desactualizado |
| Datos | Prisma sobre Supabase PostgreSQL | Tipos, migraciones versionadas y seed | Supabase client directo: menos control de esquema |
| Validación | zod en cada Route Handler | Entrada validada y tipada | Validación manual |
| Estructura | Carpetas por funcionalidad (`features/*`) | Cada dueño trabaja en su carpeta; menos conflictos | Carpetas por tipo técnico |
| IA | Interfaz `AIProvider` con `mock`, y proveedor real elegido | Taller 2 y Proyecto IA comparten el mismo endpoint; cambiar de proveedor no toca el resto | Llamar al proveedor desde el endpoint |
| Proveedor real | Gemini | Acceso por API sin servidor propio; Ollama exigiría un host accesible | Groq, Ollama |
| Despliegue | Vercel | Integración nativa con Next.js | — |

## Cambios durante la implementación

| Cambio | Motivo |
|---|---|
| Sin capa de repositorios: los servicios usan Prisma | Menos código para el tamaño y el plazo del proyecto |
| Prisma 6 con versión fijada | Mantiene `url` y `directUrl` en el esquema |
| `proxy.ts` en lugar de `middleware.ts` | Next.js 16 renombró la convención |
| Sin `cacheComponents` ni `partialPrefetching` | La app depende de cookies en casi todas las páginas |
| Node 22 | Lo exigen las librerías de Supabase y Gemini |

## Consecuencias
- La clave de IA solo existe en el servidor.
- El System Prompt vive en la tabla `assistant_config` para editarlo desde el panel admin sin redesplegar.
- Se acepta una respuesta no *streaming* en el MVP; el streaming es una mejora opcional.
