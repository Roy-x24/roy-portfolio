// Reglas de la plataforma de reservas, reducidas a una reserva de ejemplo:
// cupos atómicos, pago único por reserva y eventos guardados en un outbox.
export const CAPACITY = 12;
export const PRICE = 38;
export const initial = { sold: CAPACITY - 1, booked: false, charged: 0, broker: true, pending: 0, notices: 0, log: [] };

// Guarda un evento; sale al momento si RabbitMQ responde, o espera
const emit = (s) =>
  s.broker
    ? { ...s, notices: s.notices + 1 }
    : { ...s, pending: s.pending + 1, log: [...s.log, "waiting"] };

const note = (s, ...keys) => ({ ...s, log: [...s.log, ...keys] });

export function reducer(s, action) {
  switch (action) {
    case "buy":
      if (s.sold >= CAPACITY) return note(s, "full");
      return note(emit(note({ ...s, sold: s.sold + 1, booked: true }, "sold")), "rejected");
    case "pay":
      if (!s.booked) return s;
      if (s.charged) return note(s, "duplicate");
      return emit(note({ ...s, charged: PRICE }, "paid"));
    case "toggle":
      if (s.broker) return note({ ...s, broker: false }, "off");
      return note(
        { ...s, broker: true, notices: s.notices + s.pending, pending: 0 },
        "on",
        ...(s.pending ? ["published"] : [])
      );
    default:
      return initial;
  }
}
