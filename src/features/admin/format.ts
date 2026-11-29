// Se formatea en el servidor para que cliente y servidor muestren lo mismo.
const formatter = new Intl.DateTimeFormat("es-CO", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "America/Bogota",
});

export const formatDate = (date: Date) => formatter.format(date);
