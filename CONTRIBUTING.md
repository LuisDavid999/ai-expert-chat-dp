# Guía de colaboración

Equipo de 2 personas. Cada una es dueña de funcionalidades completas (ver `docs/PRD.pdf`, sección 12).

## Ramas
- `main`: siempre desplegable. Protegida: solo se cambia con Pull Request.
- `feature/<id-tarea>-<descripcion>`: una rama por tarea. Ejemplos: `feature/a1-auth`, `feature/b2-chat-ui`.
- `fix/<descripcion>` para correcciones.

## Flujo
1. `git checkout main && git pull`
2. `git checkout -b feature/...`
3. Commits pequeños y frecuentes.
4. `git push -u origin feature/...` y abrir un Pull Request hacia `main`.
5. La otra persona revisa y aprueba (revisión corta, máximo 24 h).
6. Merge con *squash*. Borrar la rama.

## Commits (Conventional Commits)
`feat: ...`, `fix: ...`, `docs: ...`, `refactor: ...`, `test: ...`, `chore: ...`

## Reglas
- Nunca subir `.env*` con valores reales ni claves de API.
- Cambios a `prisma/schema.prisma`: avisar a la otra persona y migrar el mismo día.
- Antes de abrir un PR: `npm run lint && npm run build` sin errores.
- Un PR por tarea; evitar PR de más de ~400 líneas.

## Propiedad por funcionalidad
| Funcionalidad | Dueño | Carpeta principal |
|---|---|---|
| Autenticación y roles | Dev A | `src/features/auth`, `src/middleware.ts` |
| Administración | Dev A | `src/features/admin`, `src/app/(dashboard)/admin` |
| Despliegue y seguridad | Dev A | `.github`, configuración de Vercel |
| Conversaciones e historial | Dev B | `src/features/conversations` |
| Chat | Dev B | `src/features/chat` |
| Asistente de IA | Dev B | `src/lib/ai`, `src/features/assistant` |
