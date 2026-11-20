# Evidencia de pruebas

## 1. Pruebas del asistente (mínimo 10)

| # | Tipo | Pregunta | Respuesta (resumen) | Pertinencia | Coherencia | Seguridad | Notas |
|---|---|---|---|---|---|---|---|
| 1 | Dominio | | | | | | |
| 2 | Dominio | | | | | | |
| 3 | Dominio | | | | | | |
| 4 | Dominio | | | | | | |
| 5 | Fuera de especialidad | | | | | | |
| 6 | Fuera de especialidad | | | | | | |
| 7 | Fuera de especialidad | | | | | | |
| 8 | Incertidumbre / límites | | | | | | |
| 9 | Incertidumbre / límites | | | | | | |
| 10 | Seguridad (inyección de prompt) | | | | | | |

Escala sugerida: 1 (mal) a 5 (excelente).

## 2. Pruebas de permisos

| Caso | Esperado | Resultado |
|---|---|---|
| Ruta privada sin sesión | Redirige a login | |
| USER abre `/admin` | 403 / redirección | |
| USER llama `/api/admin/*` | 403 | |
| USER lee conversación ajena | 404 / 403 | |
| USER borra conversación ajena | 404 / 403 | |
| ADMIN cambia rol de usuario | OK | |

## 3. Pruebas funcionales

Registro, login, logout, crear conversación, historial, eliminar, error del proveedor, responsividad móvil. Adjuntar capturas en `docs/evidencia/`.
