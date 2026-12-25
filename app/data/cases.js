import { localize } from "./portfolio";

// Ficha de cada proyecto (clave = slug). Los datos salen del README y la documentación de cada repo.
const raw = {
  "gymcoach-ai": {
    problem: {
      es: "Mucha gente entra al gimnasio sin un plan: hace ejercicios al azar, no anota cuánto levantó la semana pasada y se desmotiva. Los entrenadores de sala no alcanzan a dar seguimiento diario a cada persona.",
      en: "Many people walk into the gym without a plan: they pick exercises at random, don't write down last week's weights and lose motivation. Floor trainers can't follow up with everyone every day.",
    },
    decisions: {
      es: [
        "La rutina la calcula un planificador determinista, no el modelo de lenguaje. La IA conversa; las reglas deciden.",
        "El acceso a datos pasa por un servidor MCP que solo ve al socio de la sesión, aunque el modelo pida otra cosa.",
        "Las herramientas que escriben datos solo se ofrecen si el mensaje lo pide: un «hola» nunca modifica nada.",
        "Funciona con Claude en la nube o con Ollama sin internet, cambiando una variable de entorno.",
      ],
      en: [
        "A deterministic planner builds the routine, not the language model. The AI talks; the rules decide.",
        "Data access goes through an MCP server that only sees the member in the session, even if the model asks for something else.",
        "Tools that write data are only offered when the message asks for it: a \"hello\" never changes anything.",
        "It runs with Claude in the cloud or with Ollama offline by changing one environment variable.",
      ],
    },
    result: {
      es: "Una app web instalable con chat, entreno guiado, récords y panel para entrenadores, más un bot de Telegram. La respaldan 479 pruebas automatizadas que corren sin red ni modelo real.",
      en: "An installable web app with chat, guided workouts, records and a trainer dashboard, plus a Telegram bot. It is backed by 479 automated tests that run without network access or a real model.",
    },
    gallery: [
      { src: "/projects/gymcoach-chat.webp", alt: { es: "Chat con el entrenador virtual y el entreno del día", en: "Chat with the virtual coach and today's workout" } },
      { src: "/projects/gymcoach-progreso.webp", alt: { es: "Progreso con racha, calendario y logros", en: "Progress with streak, calendar and achievements" } },
    ],
    lab: "attack",
  },
  "plataforma-reservas-turisticas": {
    problem: {
      es: "Reservar una actividad turística implica cupos, pagos y avisos que deben coincidir. Si dos personas compran el último cupo a la vez, o si falla un aviso, el sistema no puede quedar a medias.",
      en: "Booking a tourist activity involves seats, payments and notifications that must agree. If two people buy the last seat at once, or a notification fails, the system can't be left halfway.",
    },
    decisions: {
      es: [
        "Siete servicios con su propia base de datos y un API Gateway como única entrada pública.",
        "Patrón outbox: la reserva y su evento se guardan en la misma transacción. Si RabbitMQ no responde, un proceso lo publica después.",
        "Los pagos son idempotentes por reserva, así que repetir una petición no cobra dos veces.",
        "PostgreSQL y RabbitMQ no se exponen fuera de la máquina.",
      ],
      en: [
        "Seven services, each with its own database, and an API Gateway as the only public entry point.",
        "Outbox pattern: the booking and its event are saved in the same transaction. If RabbitMQ is down, a worker publishes it later.",
        "Payments are idempotent per booking, so repeating a request doesn't charge twice.",
        "PostgreSQL and RabbitMQ are not exposed outside the machine.",
      ],
    },
    result: {
      es: "Un prototipo académico completo: reservas, pagos simulados, reseñas moderadas, comprobantes y panel de administración. Las pruebas incluyen el caso de sobreventa con compras simultáneas.",
      en: "A complete academic prototype: bookings, simulated payments, moderated reviews, receipts and an admin panel. The tests include the overselling case with simultaneous purchases.",
    },
    gallery: [
      { src: "/projects/rumbo-pago.webp", alt: { es: "Confirmación de reserva con pago simulado", en: "Booking confirmation with simulated payment" } },
      { src: "/projects/rumbo-admin.webp", alt: { es: "Panel de administración con reservas por confirmar", en: "Admin panel with bookings awaiting confirmation" } },
    ],
    architecture: true,
    lab: "bookings",
  },
  "sistema-ddc-inmobiliario": {
    problem: {
      es: "Las promotoras inmobiliarias de Panamá deben conocer a sus clientes y poder demostrar cada decisión. Con documentos sueltos es difícil saber quién aprobó qué y por qué.",
      en: "Real estate developers in Panama must know their customers and be able to prove every decision. With scattered documents it is hard to tell who approved what, and why.",
    },
    decisions: {
      es: [
        "La IA y el OCR extraen datos, comparan evidencia y resumen expedientes, pero no aprueban a nadie: eso lo hacen reglas y personas autorizadas.",
        "La matriz de riesgo tiene versiones, para saber con qué criterio se evaluó cada caso.",
        "Cada rol ve su propia bandeja: el empleado prepara y el oficial de cumplimiento revisa excepciones.",
        "Los documentos se guardan con su hash SHA-256 para detectar cambios.",
      ],
      en: [
        "AI and OCR extract data, compare evidence and summarize files, but they approve no one: rules and authorized people do.",
        "The risk matrix is versioned, so you know which criteria each case was assessed with.",
        "Each role gets its own queue: staff prepare files and the compliance officer reviews exceptions.",
        "Documents are stored with their SHA-256 hash to detect changes.",
      ],
    },
    result: {
      es: "Un sistema con cuatro roles, auditoría funcional y técnica, y pruebas E2E con Playwright para el acceso, la IA y el prellenado por OCR.",
      en: "A system with four roles, functional and technical audit trails, and Playwright E2E tests covering sign-in, AI and OCR prefill.",
    },
  },
  "ddc-kyc-sistema": {
    problem: {
      es: "La Ley 23 de 2015 obliga a ciertas entidades de Panamá a verificar a sus clientes. El equipo necesitaba un módulo común y una forma ordenada de construirlo entre varias personas.",
      en: "Panama's Law 23 of 2015 requires certain entities to verify their customers. The team needed a shared module and an orderly way for several people to build it.",
    },
    decisions: {
      es: [
        "Ramas feature → qa → master: nada llega a la versión estable sin pasar por validación.",
        "Autenticación con JWT y contraseñas cifradas con bcrypt.",
        "Reglas de riesgo, estados y auditoría en una capa de servicios, separadas de las rutas de la API.",
      ],
      en: [
        "feature → qa → master branches: nothing reaches the stable version without validation.",
        "Authentication with JWT and passwords hashed with bcrypt.",
        "Risk, status and audit rules live in a service layer, separate from the API routes.",
      ],
    },
    result: {
      es: "Un entorno completo que se levanta con un solo comando de Docker Compose, con roles de administrador, operador, oficial de cumplimiento y auditor.",
      en: "A complete environment that starts with a single Docker Compose command, with administrator, operator, compliance officer and auditor roles.",
    },
  },
  PokePelea: {
    problem: {
      es: "Un combate por turnos entre dos navegadores necesita que ambos vean el mismo estado y que ninguno pueda hacer trampa con el daño o el orden de los turnos.",
      en: "A turn-based battle between two browsers needs both to see the same state, with neither able to cheat on damage or turn order.",
    },
    decisions: {
      es: [
        "Salas con un código de 6 caracteres: entrar es tan simple como compartirlo.",
        "Fórmula de daño completa: tipos, precisión, críticos, estados y prioridad de movimientos.",
        "Más de 300 Pokémon y 147 movimientos importados de PokéAPI y guardados en MongoDB.",
        "Inicio de sesión con Clerk y suscripción de prueba con Stripe para las versiones shiny.",
      ],
      en: [
        "Rooms with a 6-character code: joining is as simple as sharing it.",
        "A complete damage formula: types, accuracy, critical hits, status effects and move priority.",
        "More than 300 Pokémon and 147 moves imported from PokéAPI and stored in MongoDB.",
        "Sign-in with Clerk and a Stripe test-mode subscription for shiny versions.",
      ],
    },
    result: {
      es: "Un juego 1 contra 1 con lobby, selección de equipo, combate y registro de cada turno. Fue un proyecto universitario.",
      en: "A one-on-one game with a lobby, team selection, battles and a log of every turn. It was a university project.",
    },
  },
  checkers: {
    problem: {
      es: "La mayoría de las IA de damas usa minimax. Este proyecto prueba otro camino: jugar usando búsqueda heurística A*, un algoritmo pensado para encontrar caminos, no para enfrentarse a un rival.",
      en: "Most checkers AIs use minimax. This project tries another route: playing with A* heuristic search, an algorithm designed to find paths, not to face an opponent.",
    },
    decisions: {
      es: [
        "Cada tablero es un nodo. El costo combina lo recorrido con una evaluación de fichas, damas, centro, avance y amenazas.",
        "La dificultad limita la profundidad y los nodos que se exploran: 80 en fácil, 900 en medio y 2200 en difícil.",
        "La IA vive en su propio servicio, sin depender de la web ni de la base de datos. Por eso puede correr aquí mismo.",
      ],
      en: [
        "Each board is a node. The cost combines the path so far with an evaluation of pieces, kings, center, advancement and threats.",
        "Difficulty limits the depth and the nodes explored: 80 on easy, 900 on medium and 2200 on hard.",
        "The AI lives in its own service, independent from the website and the database. That's why it can run right here.",
      ],
    },
    result: {
      es: "Un juego con capturas múltiples, coronación, empates, cuentas y ranking. Abajo puedes jugar contra el motor.",
      en: "A game with multiple captures, kinging, draws, accounts and rankings. You can play against the engine below.",
    },
    demo: true,
  },
  pollclass: {
    problem: {
      es: "Un profesor quiere preguntar algo y ver las respuestas de la clase al momento, sin instalar nada y con la red que haya en el salón.",
      en: "A teacher wants to ask something and see the class's answers right away, without installing anything and on whatever network the classroom has.",
    },
    decisions: {
      es: [
        "Consulta periódica por HTTP en lugar de WebSockets: menos piezas y suficiente para una encuesta.",
        "Los estudiantes entran con un código corto.",
        "Los resultados se dibujan con Recharts y se actualizan solos.",
      ],
      en: [
        "Periodic HTTP requests instead of WebSockets: fewer moving parts and enough for a poll.",
        "Students join with a short code.",
        "Results are charted with Recharts and refresh on their own.",
      ],
    },
    result: {
      es: "Una app con vistas de profesor y estudiante, y 25 pruebas E2E que cubren el acceso, la creación de encuestas y la votación.",
      en: "An app with teacher and student views, and 25 E2E tests covering sign-in, poll creation and voting.",
    },
  },
};

const cases = { es: localize(raw, "es"), en: localize(raw, "en") };
export const getCase = (lang, slug) => cases[lang][slug];
export const caseSlugs = Object.keys(raw);
