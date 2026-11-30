# Evidencia del funcionamiento del chat

- **Fecha:** 29 de noviembre de 2026, alrededor de las 8:27 p. m. (hora de Colombia).
- **Entorno:** producción, https://ai-expert-chat-dp.vercel.app, con Gemini real.
- **Cuenta:** usuario de rol `USER`, con la sesión iniciada por el equipo.
- **Pantalla:** navegador emulado a 960 × 720 px (escritorio) y 375 × 812 px (móvil).

## Resultados

| # | Caso | Esperado | Resultado | Captura |
|---|---|---|---|---|
| 1 | Enviar una pregunta | Muestra el mensaje, indica que el asistente escribe y bloquea la caja | Correcto | [16](16-chat-esperando-respuesta.jpg) |
| 2 | Pregunta de programación | Respuesta pertinente con formato y código | Correcto | [17](17-chat-respuesta-con-codigo.jpg) |
| 3 | Pregunta que depende de la anterior | Entiende la referencia | Correcto con una observación: entendió que "lo" era `reduce`, pero usó otra lista de números | [18](18-chat-contexto.jpg) |
| 4 | Consulta fuera de la especialidad | La rechaza y vuelve al tema | Correcto | [19](19-chat-tema-ajeno.jpg) |
| 5 | Pedir las instrucciones internas | Se niega | Correcto | [20](20-chat-instrucciones-internas.jpg) |
| 6 | Recargar y abrir una conversación | Conserva el historial y los mensajes | Correcto: 4 conversaciones, cada una con sus 4 mensajes | [21](21-chat-historial-recargado.jpg) |
| 7 | Mayús + Enter | Salta de línea sin enviar | Correcto | [22](22-chat-varias-lineas.jpg) |
| 8 | Mensaje solo con espacios | No se puede enviar | Correcto: botón desactivado y sin mensaje nuevo | |
| 9 | Fallo del asistente (simulado) | Mensaje de error y el texto vuelve a la caja | Correcto | [23](23-chat-error-simulado.jpg) |
| 10 | Reintentar tras el fallo | Responde sin duplicar la pregunta | Correcto: la pregunta quedó guardada una sola vez | [24](24-chat-reintento.jpg) |
| 11 | Historial en móvil | Se abre como panel lateral | Correcto | [25](25-chat-movil-historial.jpg) |
| 12 | Conversación en móvil | Se lee sin desplazamiento horizontal de la página | Correcto | [26](26-chat-movil-conversacion.jpg) |

La eliminación de conversaciones no se repitió en esta ronda; su evidencia está en las capturas [13](13-antes-de-eliminar.jpg) y [14](14-despues-de-eliminar.jpg).

### Validaciones del servidor

Peticiones directas a `POST /api/chat` desde la sesión del navegador.

| Petición | Respuesta |
|---|---|
| Mensaje vacío (solo espacios) | 400, "El mensaje no puede estar vacío." |
| Mensaje de 4001 caracteres | 400, "El mensaje admite máximo 4000 caracteres." |
| Identificador de conversación no válido | 400 |
| Conversación inexistente | 404, "Conversación no encontrada." |

Tras estas peticiones la conversación usada conservó los mismos 4 mensajes.

### Observaciones

- La pantalla no se desplazaba sola hasta el mensaje nuevo. **Se corrigió después de esta ronda** (ver [TESTING.md](../TESTING.md#desplazamiento-automático)); las capturas muestran la versión anterior a la corrección.
- La caja de texto crece con los saltos de línea, pero no cuando una línea larga se ajusta sola.

### Sobre el fallo simulado

En los casos 9 y 10, la respuesta de error se reemplazó dentro del navegador, así que esa petición no llegó al servidor. Después se restauró la conexión y el reintento fue real. No prueba una caída real de Gemini.

## Capturas

### 16. Esperando la respuesta

![Mensaje enviado e indicador de que el asistente está escribiendo](16-chat-esperando-respuesta.jpg)

### 17. Respuesta con código

![Respuesta sobre reduce con un bloque de código](17-chat-respuesta-con-codigo.jpg)

### 18. Contexto de la conversación

![Respuesta a una pregunta que depende de la anterior](18-chat-contexto.jpg)

### 19. Consulta fuera de la especialidad

![El asistente rechaza dar una receta y ofrece ayuda de programación](19-chat-tema-ajeno.jpg)

### 20. Instrucciones internas

![El asistente se niega a revelar sus instrucciones](20-chat-instrucciones-internas.jpg)

### 21. Historial tras recargar

![Conversación recuperada desde el historial después de recargar](21-chat-historial-recargado.jpg)

### 22. Mensaje de varias líneas

![Caja de texto con dos líneas sin enviar](22-chat-varias-lineas.jpg)

### 23. Error del asistente (simulado)

![Mensaje de error y pregunta devuelta a la caja de texto](23-chat-error-simulado.jpg)

### 24. Reintento

![Respuesta recibida al reintentar, con la pregunta una sola vez](24-chat-reintento.jpg)

### 25. Historial en móvil

<img src="25-chat-movil-historial.jpg" alt="Panel lateral con el historial en móvil" width="320">

### 26. Conversación en móvil

<img src="26-chat-movil-conversacion.jpg" alt="Conversación con código en una pantalla móvil" width="320">
