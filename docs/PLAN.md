# Plan de desarrollo

Fecha de inicio: 19 de noviembre de 2026 · Congelar código: 27 de noviembre · Entrega: 29 de noviembre, 11:59 PM.
IDs de tarea según `PRD.pdf`, sección 12. A = Dev A, B = Dev B.

## Fase 0 — Cimientos (19–20 nov)
- [ ] T0.1 Decidir especialidad, proveedor de IA y herramientas (ADR 0001)
- [ ] T0.2 Repo en GitHub, `main` protegida, acceso al docente
- [ ] T0.3 `create-next-app` (TypeScript, Tailwind, App Router, `src/`) — B
- [ ] T0.4 Proyecto Supabase, Prisma, `DATABASE_URL` / `DIRECT_URL` — A
- [ ] T0.5 Esquema Prisma completo y contrato de API congelados — A+B
- [ ] Interfaz `AIProvider` con implementación `mock` — B
- [ ] Primer despliegue "hola mundo" en Vercel con variables — A

**Salida:** repo clonable, app corriendo en local y en Vercel, BD migrada.

## Fase 1 — MVP / Taller 2 (20–24 nov)
Vertical slices; cada uno termina con UI + API + BD + prueba de permisos.

| Orden | Slice | Dueño | Tareas |
|---|---|---|---|
| 1 | Autenticación y roles | A | A1.1–A1.5 |
| 1 | Conversaciones e historial | B | B1.1–B1.5 (con usuario fijo hasta que exista `getSession`) |
| 2 | Chat con respuesta simulada | B | B2.1–B2.3 |
| 2 | Administración: usuarios y roles | A | A2.1 |
| 3 | Despliegue Taller 2 | A | A3.1 |

**Salida (hito Taller 2):** registro/login, roles, CRUD de conversaciones, historial, chat con respuestas simuladas, responsivo y desplegado.

## Fase 2 — Proyecto IA y características avanzadas (24–27 nov)
- [ ] B3.1–B3.2 Proveedor real y `lib/ai` (el servicio solo cambia `AI_PROVIDER=mock` → real)
- [ ] B3.3 System Prompt
- [ ] A2.2 Configuración del asistente (BD + panel) y `getAssistantConfig()`
- [ ] B3.4 Modelo real con contexto de los últimos N mensajes
- [ ] B3.5 Errores, timeouts, reintentar
- [ ] B3.6 Markdown y código en respuestas
- [ ] A2.3 Estadísticas
- [ ] B3.9 Innovación (streaming o títulos automáticos), solo si hay tiempo

**Salida:** asistente real y especializado; panel admin completo.

## Fase 3 — Pruebas, seguridad y entrega (27–29 nov)
- [ ] B3.7–B3.8 Batería de ≥10 preguntas y ajuste del prompt → `docs/TESTING.md`
- [ ] A1.5, A2.4, B1.5 Pruebas de permisos
- [ ] A3.2 Revisión de seguridad (secretos, autorización, validación)
- [ ] A3.3 Despliegue final y verificación en producción
- [ ] A3.4, T9.1 `DESIGN.md` completo
- [ ] T9.2–T9.3 README final y evidencias
- [ ] T9.4 Ensayo de demo y plan B si cae el proveedor

## Hitos y riesgos
| Fecha | Hito |
|---|---|
| 20 nov | Fase 0 lista |
| 24 nov | Taller 2 desplegado |
| 26 nov | IA real integrada |
| 27 nov | Congelamiento de código |
| 29 nov | Entrega |

Riesgo principal: el calendario original se movió porque el trabajo empieza el 19 de nov. Si algo se atrasa, recortar en este orden: B3.9 (innovación) → A2.3 (estadísticas) → pulido visual.

## Definición de terminado (por tarea)
Funciona en local y en Vercel · permisos validados en backend · lint y build limpios · PR revisado por la otra persona.
