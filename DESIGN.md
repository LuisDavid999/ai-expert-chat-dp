# DESIGN — AI Expert Chat

> Documento vivo. Cada sección se completa a medida que se implementa. Las decisiones importantes se registran en `docs/adr/`.

## 1. Contexto y alcance
- Problema y objetivo.
- Especialidad del asistente y su alcance (qué sí y qué no responde).
- Fuera de alcance.

## 2. Arquitectura

### 2.1 Vista general
```
Navegador (React) ──► Next.js (Vercel)
                        ├─ Middleware: sesión y rutas protegidas
                        ├─ Route Handlers (/api/*): validación, autorización
                        │     └─ Servicios (lógica de negocio)
                        │           ├─ Repositorios (Prisma) ──► Supabase PostgreSQL
                        │           └─ Proveedor de IA (interfaz) ──► Gemini / Groq / mock
                        └─ Supabase Auth (sesiones por cookie)
```

### 2.2 Capas
| Capa | Responsabilidad | Regla |
|---|---|---|
| UI (`app/`, `features/*/components`) | Presentación y estado de interfaz | No conoce Prisma ni claves |
| Route Handlers (`app/api`) | Validar entrada (zod), autenticar, autorizar, responder | Delgados: sin lógica de negocio |
| Servicios (`features/*/service`) | Reglas de negocio | No dependen de HTTP |
| Repositorios (`features/*/repository`) | Acceso a datos con Prisma | Única capa que toca la BD |
| `lib/ai` | Interfaz `AIProvider` e implementaciones | Solo servidor |

### 2.3 Decisiones clave (resumen)
- [Completar con enlaces a ADR] Supabase Auth, Prisma, proveedor de IA, streaming sí/no.

## 3. Modelo de datos
- Diagrama ER (completar).
- Tablas: `profiles`, `conversations`, `messages`, `assistant_config`.
- Índices y relaciones (cascada al borrar conversación).
- Seguridad: verificación de dueño en cada consulta; RLS como defensa adicional.

## 4. API
Tabla de endpoints con método, ruta, rol requerido, cuerpo de entrada, respuesta y códigos de error.
(Plantilla en el PRD, sección 8; completar al implementar.)

## 5. Autenticación y autorización
- Flujo de registro e inicio de sesión.
- Cómo se resuelve la sesión en el servidor (`getSession`) y cómo se exige un rol (`requireRole`).
- Matriz de permisos USER vs ADMIN.

## 6. Flujo del chat
1. Validar entrada y sesión.
2. Verificar que la conversación pertenece al usuario.
3. Guardar el mensaje del usuario.
4. Cargar configuración del asistente y los últimos N mensajes.
5. Llamar al proveedor de IA.
6. Guardar y devolver la respuesta.
7. Manejo de errores y timeouts (qué ve el usuario).

## 7. Asistente de IA
- Proveedor y modelo elegidos, justificación y límites de uso.
- **System Prompt** (versión final y versiones anteriores con motivo del cambio).
- Estrategia de contexto (ventana de N mensajes).
- Manejo de consultas fuera de dominio e incertidumbre.

## 8. Seguridad
- Variables de entorno y manejo de secretos.
- Validación de entrada y límites de longitud.
- Autorización en backend para cada endpoint.
- Riesgos conocidos (inyección de prompt, abuso del endpoint) y mitigaciones.

## 9. Pruebas
- Estrategia (unitarias, integración, manuales).
- Resumen de resultados; detalle en `docs/TESTING.md`.

## 10. Despliegue
- Entornos, variables, migraciones en producción y verificación posterior.

## 11. Decisiones pendientes y deuda técnica
- Lista de pendientes.
