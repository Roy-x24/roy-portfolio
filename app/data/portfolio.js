// Todo el contenido del portafolio vive aquí.
// Los textos traducibles son objetos { es, en }; getContent(lang) devuelve
// la misma estructura con el idioma ya resuelto.

export const LANGS = ["es", "en"];
export const SITE_URL = "https://roy-portfolio-peach.vercel.app";

const raw = {
  profile: {
    name: "Roy Barrera",
    location: { es: "Panamá", en: "Panama" },
    email: "roybarrera508@gmail.com",
    phone: "+507 6763-0242",
    whatsapp: "https://wa.me/50767630242",
    github: "https://github.com/Roy-x24",
    linkedin: "https://www.linkedin.com/in/roy-barrera-0077b1340/",
    cv: { es: "/CV-Roy-Barrera-ES.pdf", en: "/CV-Roy-Barrera-EN.pdf" },
    title: { es: "Desarrollador Full Stack", en: "Full Stack Developer" },
  },

  skillGroups: [
    {
      title: "Frontend",
      items: ["React", "Next.js", "Vue.js", "Angular", "React Native", "Tailwind CSS", "JavaScript", "TypeScript", "HTML / CSS"],
    },
    {
      title: "Backend",
      items: ["Python", "FastAPI", "Flask", "Node.js", "Bun", "Hono", "PHP", "Java", "Spring"],
    },
    {
      title: { es: "IA y automatización", en: "AI & automation" },
      items: ["MCP", { es: "Multiagentes", en: "Multi-agent systems" }, "RAG", "Claude API", "Ollama", "n8n"],
    },
    {
      title: { es: "Datos", en: "Data" },
      items: ["PostgreSQL", "MySQL", "SQL Server", "MongoDB", "SQLite", { es: "Modelado de datos", en: "Data modeling" }],
    },
    {
      title: { es: "DevOps y calidad", en: "DevOps & quality" },
      items: ["Docker", "Docker Compose", "RabbitMQ", "Playwright", "SonarQube", "Git", "GitHub", "GitLab"],
    },
  ],

  softSkills: [
    { es: "Trabajo en equipo", en: "Teamwork" },
    "Scrum / Agile",
    { es: "Documentación técnica", en: "Technical documentation" },
    { es: "Resolución de problemas", en: "Problem solving" },
    { es: "Aprendizaje rápido", en: "Fast learner" },
    { es: "Responsabilidad", en: "Accountability" },
  ],

  // `repo` solo en repositorios públicos: los privados dan 404 a los visitantes
  // y la tarjeta ofrece pedir una demo. Si haces público uno, añade su `repo`.
  projects: [
    {
      slug: "gymcoach-ai",
      lab: true,
      color: "green",
      image: "/projects/gymcoach-rutina.webp",
      title: "GymCoach AI",
      tagline: { es: "Agente de IA para gimnasios con servidor MCP propio", en: "AI agent for gyms with its own MCP server" },
      description: {
        es: "Un orquestador reparte cada mensaje entre agentes entrenador, analista y técnico (con RAG), y un revisor. Genera rutinas semanales, guía el entreno serie por serie, registra el progreso y envía recordatorios por Telegram con n8n. Funciona en la nube con Claude o sin internet con Ollama.",
        en: "An orchestrator routes each message to coach, analyst and technique agents (with RAG), plus a reviewer. It builds weekly routines, guides workouts set by set, tracks progress and sends Telegram reminders through n8n. Runs in the cloud with Claude or offline with Ollama.",
      },
      stack: ["Python", "FastAPI", "MCP", "SQLite", "n8n", "Docker"],
      category: "AI",
      featured: true,
      highlights: {
        es: ["479 pruebas automatizadas", "Defensas contra inyección de prompts", "Web instalable (PWA)"],
        en: ["479 automated tests", "Prompt-injection defenses", "Installable web app (PWA)"],
      },
      repo: "https://github.com/Roy-x24/gymcoach-ai",
    },
    {
      slug: "plataforma-reservas-turisticas",
      lab: true,
      color: "blue",
      image: "/projects/rumbo-inicio.webp",
      title: { es: "Plataforma de Reservas Turísticas", en: "Tourism Booking Platform" },
      tagline: { es: "rumbo. — microservicios para turismo en Panamá", en: "rumbo. — microservices for tourism in Panama" },
      description: {
        es: "Prototipo para gestionar reservas de actividades turísticas: API Gateway como único punto de entrada, 7 servicios, PostgreSQL por servicio y eventos con RabbitMQ. Roles de cliente y administrador, reseñas moderadas y comprobantes descargables.",
        en: "Prototype for managing bookings of tourist activities: an API Gateway as the single entry point, 7 services, one PostgreSQL database per service and events over RabbitMQ. Customer and admin roles, moderated reviews and downloadable receipts.",
      },
      stack: ["React", "TypeScript", "PostgreSQL", "RabbitMQ", "Docker"],
      category: "Full Stack",
      featured: true,
      highlights: {
        es: ["7 microservicios", "Eventos con RabbitMQ", "Login con Google"],
        en: ["7 microservices", "RabbitMQ events", "Google sign-in"],
      },
    },
    {
      slug: "sistema-ddc-inmobiliario",
      color: "yellow",
      title: { es: "DDC/KYC Inmobiliario", en: "Real Estate CDD/KYC" },
      tagline: { es: "Debida diligencia de clientes asistida con IA y OCR", en: "Customer due diligence assisted by AI and OCR" },
      description: {
        es: "Sistema web para promotoras inmobiliarias de Panamá: registro de clientes, revisión documental, beneficiarios finales, matriz de riesgo versionada y auditoría completa. La IA asiste, pero las decisiones de cumplimiento siguen en reglas deterministas y usuarios autorizados.",
        en: "Web system for real estate developers in Panama: customer records, document review, beneficial owners, a versioned risk matrix and a full audit trail. AI assists, but compliance decisions stay with deterministic rules and authorized users.",
      },
      stack: ["React", "FastAPI", "PostgreSQL", "JWT", "Playwright"],
      category: "Full Stack",
      featured: true,
      highlights: {
        es: ["Roles y auditoría", "OCR + IA configurable", "Pruebas E2E"],
        en: ["Roles and audit trail", "Configurable OCR + AI", "E2E tests"],
      },
      repo: "https://github.com/Roy-x24/sistema-ddc-inmobiliario",
    },
    {
      slug: "ddc-kyc-sistema",
      color: "red",
      title: { es: "Sistema DDC/KYC", en: "CDD/KYC System" },
      tagline: { es: "Cumplimiento bajo la Ley 23 de 2015", en: "Compliance under Panama's Law 23 of 2015" },
      description: {
        es: "Módulo de Debida Diligencia de Clientes para entidades obligadas en Panamá, con flujo de ramas feature → qa → master, autenticación JWT con bcrypt y stack completo orquestado con Docker Compose.",
        en: "Customer Due Diligence module for regulated entities in Panama, with a feature → qa → master branch flow, JWT authentication with bcrypt and the full stack orchestrated with Docker Compose.",
      },
      stack: ["React", "FastAPI", "PostgreSQL", "SQLAlchemy", "Docker"],
      category: "Backend",
      highlights: { es: ["Flujo de ramas con QA", "JWT + bcrypt"], en: ["Branch flow with QA", "JWT + bcrypt"] },
    },
    {
      slug: "PokePelea",
      color: "pink",
      title: "Pokémon Battle Rooms",
      tagline: { es: "Batallas 1 vs 1 por salas con código", en: "1v1 battles in rooms you join by code" },
      description: {
        es: "Aplicación web de batallas por turnos: un jugador crea la sala, otro se une con un código y ambos arman equipos de hasta 6 Pokémon con datos de PokéAPI. Autenticación con Clerk y pagos con Stripe en modo prueba.",
        en: "Turn-based battle web app: one player creates a room, another joins with a code, and both build teams of up to 6 Pokémon using PokéAPI data. Authentication with Clerk and payments with Stripe in test mode.",
      },
      stack: ["React", "Bun", "Hono", "MongoDB", "Clerk", "Stripe"],
      category: "Full Stack",
      highlights: { es: ["Salas multijugador", "Clerk + Stripe"], en: ["Multiplayer rooms", "Clerk + Stripe"] },
    },
    {
      slug: "checkers",
      color: "teal",
      demo: true,
      title: { es: "Damas AI", en: "Checkers AI" },
      tagline: { es: "Damas inglesas contra una IA con búsqueda A*", en: "English draughts against an A* search AI" },
      description: {
        es: "Juego de damas 8×8 con motor de reglas completo (capturas múltiples, coronación, empate por repetición) y una IA basada en heurísticas de búsqueda A* con tres niveles de dificultad.",
        en: "8×8 checkers game with a complete rules engine (multiple captures, kinging, draw by repetition) and an AI based on A* search heuristics with three difficulty levels.",
      },
      stack: ["React", "TypeScript", "Bun", "Docker"],
      category: "Frontend",
      highlights: { es: ["IA con A*", "3 niveles de dificultad"], en: ["A* powered AI", "3 difficulty levels"] },
    },
    {
      slug: "pollclass",
      color: "blue",
      title: "PollClass",
      tagline: { es: "Encuestas en vivo para clases, sin WebSockets", en: "Live classroom polls, without WebSockets" },
      description: {
        es: "Sistema de encuestas en tiempo casi real usando polling HTTP sobre una API REST en Bun + Hono, resultados con gráficos de Recharts y pruebas E2E.",
        en: "Near real-time polling system using HTTP polling over a Bun + Hono REST API, with results charted in Recharts and E2E tests.",
      },
      stack: ["React", "Tailwind", "Bun", "Hono", "MongoDB"],
      category: "Full Stack",
      highlights: { es: ["Polling HTTP", "Gráficos en vivo"], en: ["HTTP polling", "Live charts"] },
    },
  ],

  experience: [
    {
      org: { es: "DITIC — Universidad Tecnológica de Panamá", en: "DITIC — Technological University of Panama" },
      role: { es: "Desarrollador Web · Práctica profesional", en: "Web Developer · Internship" },
      summary: {
        es: "Migración de sistemas legacy a una arquitectura moderna con Flask y Vue.js, con validación end-to-end y documentación técnica.",
        en: "Migrated legacy systems to a modern architecture with Flask and Vue.js, with end-to-end validation and technical documentation.",
      },
      bullets: {
        es: ["Arquitectura MVC y API REST", "Componentes Vue.js modulares", "Ciclo completo de despliegue", "Documentación y control de versiones"],
        en: ["MVC architecture and REST API", "Modular Vue.js components", "Full deployment cycle", "Documentation and version control"],
      },
      tags: ["Flask", "Vue.js", "Python", "Docker", "PHP OOP"],
    },
    {
      org: "Fundación Ayudinga",
      role: { es: "Desarrollador Frontend · Voluntariado", en: "Frontend Developer · Volunteer" },
      summary: {
        es: "Interfaces modernas con React y Tailwind CSS bajo metodología Scrum, enfocadas en mantenibilidad y calidad.",
        en: "Modern interfaces with React and Tailwind CSS in a Scrum team, focused on maintainability and quality.",
      },
      bullets: {
        es: ["Metodología Scrum / Agile", "UI/UX responsivo y accesible", "Clean Code y code reviews", "Trabajo colaborativo remoto"],
        en: ["Scrum / Agile methodology", "Responsive, accessible UI/UX", "Clean Code and code reviews", "Remote collaboration"],
      },
      tags: ["React", "Tailwind CSS", "Git"],
    },
  ],

  education: [
    {
      title: { es: "Lic. en Desarrollo y Gestión de Software", en: "B.Sc. in Software Development and Management" },
      org: { es: "Universidad Tecnológica de Panamá", en: "Technological University of Panama" },
      period: { es: "2023 – actualidad", en: "2023 – present" },
      state: "progress",
      status: { es: "En progreso", en: "In progress" },
    },
    {
      title: "Responsive Web Design",
      org: "freeCodeCamp",
      state: "done",
      status: { es: "Certificado", en: "Certified" },
    },
    {
      title: "PCAP – Certified Associate in Python Programming",
      org: "Python Institute",
      state: "studying",
      status: { es: "En curso", en: "Studying" },
    },
    {
      title: "Cloud Fundamentals",
      org: "AWS / Microsoft Learn",
      state: "studying",
      status: { es: "En curso", en: "Studying" },
    },
    {
      title: { es: "Bachillerato en Comercio", en: "High School Diploma in Commerce" },
      org: "Escuela Secundaria Fernando de Lesseps",
      period: "2020 – 2022",
      state: "done",
      status: { es: "Completado", en: "Completed" },
      cvOnly: true,
    },
  ],

  principles: [
    { title: "Clean Code", text: { es: "Código legible, modular y con revisiones de pares.", en: "Readable, modular code with peer reviews." } },
    { title: { es: "Seguridad primero", en: "Security first" }, text: { es: "Validación, roles y trazabilidad desde el diseño.", en: "Validation, roles and traceability by design." } },
    { title: { es: "Entregas pequeñas", en: "Small releases" }, text: { es: "Scrum, iteraciones cortas y feedback constante.", en: "Scrum, short iterations and constant feedback." } },
    { title: { es: "Todo documentado", en: "Everything documented" }, text: { es: "READMEs, APIs y decisiones que cualquiera entiende.", en: "READMEs, APIs and decisions anyone can follow." } },
  ],

  // Textos de la interfaz
  ui: {
    meta: {
      title: { es: "Roy Barrera | Desarrollador Full Stack", en: "Roy Barrera | Full Stack Developer" },
      description: {
        es: "Portafolio de Roy Barrera, desarrollador de software en Panamá: agentes de IA, microservicios, APIs con FastAPI y Bun, interfaces con React y Next.js.",
        en: "Portfolio of Roy Barrera, software developer in Panama: AI agents, microservices, APIs with FastAPI and Bun, interfaces with React and Next.js.",
      },
    },
    nav: {
      items: [
        { id: "proyectos", name: { es: "Proyectos", en: "Projects" } },
        { id: "experiencia", name: { es: "Experiencia", en: "Experience" } },
        { id: "habilidades", name: { es: "Habilidades", en: "Skills" } },
        { id: "sobre-mi", name: { es: "Sobre mí", en: "About" } },
        { id: "blog", name: "Blog" },
        { id: "contacto", name: { es: "Contacto", en: "Contact" } },
      ],
      cv: { es: "Descargar CV", en: "Download CV" },
      menu: { es: "Menú", en: "Menu" },
      palette: { es: "Buscar en la página", en: "Search this page" },
      language: { es: "Idioma", en: "Language" },
      theme: { es: "Cambiar entre modo claro y oscuro", en: "Switch between light and dark mode" },
      skip: { es: "Saltar al contenido", en: "Skip to content" },
    },
    hero: {
      available: { es: "Disponible para nuevas oportunidades", en: "Open to new opportunities" },
      intro: {
        es: "Desarrollo software de punta a punta desde Panamá: APIs, microservicios, agentes de IA e interfaces que resuelven problemas reales.",
        en: "I build software end to end from Panama: APIs, microservices, AI agents and interfaces that solve real problems.",
      },
      projects: { es: "Ver proyectos", en: "See projects" },
      route: { es: "Panamá – APIs – Microservicios – Agentes de IA – Interfaces", en: "Panama – APIs – Microservices – AI agents – Interfaces" },
      windows: { es: "Toca una ventana y verás los proyectos hechos con esa tecnología.", en: "Tap a window to see the projects built with that technology." },
      honk: { es: "Tocar la corneta", en: "Sound the horn" },
      filterBy: { es: "Ver proyectos con", en: "See projects using" },
    },
    about: {
      photo: { es: "Avatar de Roy Barrera: un gato con gafas de sol y audífonos", en: "Roy Barrera's avatar: a cat with sunglasses and headphones" },
      title: { es: "Sobre mí", en: "About me" },
      paragraphs: {
        es: [
          "Soy desarrollador de software con experiencia en frontend y backend, en proyectos académicos y profesionales donde he diseñado, desarrollado e integrado aplicaciones web y sistemas internos.",
          "Me gusta entender bien el problema, planificar la solución y escribir código estructurado y mantenible. He trabajado con microservicios, bases de datos, APIs y, más recientemente, agentes de IA con herramientas MCP.",
          "Estudio la Licenciatura en Desarrollo y Gestión de Software en la UTP y me preparo para la certificación PCAP de Python.",
        ],
        en: [
          "I'm a software developer with frontend and backend experience across academic and professional projects, where I've designed, built and integrated web applications and internal systems.",
          "I like to understand the problem, plan the solution and write structured, maintainable code. I've worked with microservices, databases, APIs and, more recently, AI agents with MCP tools.",
          "I'm studying Software Development and Management at UTP and preparing for the PCAP Python certification.",
        ],
      },
    },
    skills: {
      title: { es: "Habilidades", en: "Skills" },
      subtitle: { es: "Las tecnologías con las que he construido y desplegado software.", en: "The technologies I've used to build and deploy software." },
      soft: { es: "Personales", en: "Personal" },
    },
    projects: {
      title: { es: "Proyectos", en: "Projects" },
      subtitle: {
        es: "Agentes de IA, microservicios, plataformas de cumplimiento y juegos. Cada ficha cuenta el problema, las decisiones y el resultado.",
        en: "AI agents, microservices, compliance platforms and games. Each page covers the problem, the decisions and the result.",
      },
      filters: [
        { id: "all", name: { es: "Todos", en: "All" } },
        { id: "Full Stack", name: "Full Stack" },
        { id: "AI", name: { es: "IA", en: "AI" } },
        { id: "Backend", name: "Backend" },
        { id: "Frontend", name: "Frontend" },
      ],
      screenshot: { es: "Captura de", en: "Screenshot of" },
      details: { es: "Ver la ficha", en: "Read the case" },
      play: { es: "Jugar la demo", en: "Play the demo" },
      try: { es: "Probar la demo", en: "Try the demo" },
      code: { es: "Ver código", en: "View code" },
      demo: { es: "Pedir una demo", en: "Request a demo" },
      demoSubject: { es: "Demo del proyecto", en: "Project demo" },
      more: { es: "Más proyectos en GitHub", en: "More projects on GitHub" },
      clear: { es: "Quitar filtro", en: "Clear filter" },
    },
    caseStudy: {
      problem: { es: "El problema", en: "The problem" },
      decisions: { es: "Decisiones", en: "Decisions" },
      result: { es: "El resultado", en: "The result" },
      stack: "Stack",
      back: { es: "Todos los proyectos", en: "All projects" },
      next: { es: "Siguiente proyecto", en: "Next project" },
      privateCode: { es: "El código de este proyecto es privado.", en: "This project's code is private." },
    },
    blog: {
      title: "Blog",
      subtitle: { es: "Notas sobre lo que aprendo construyendo.", en: "Notes on what I learn while building." },
      back: { es: "Volver al blog", en: "Back to the blog" },
    },
    checkers: {
      title: { es: "Juega contra la IA", en: "Play against the AI" },
      intro: { es: "Es el motor real del proyecto y funciona en tu navegador. Tú juegas con las fichas rojas; si puedes capturar, estás obligado a hacerlo.", en: "This is the project's real engine, running in your browser. You play red; if you can capture, you must." },
      level: { es: "Dificultad", en: "Difficulty" },
      levels: { easy: { es: "Fácil", en: "Easy" }, medium: { es: "Medio", en: "Medium" }, hard: { es: "Difícil", en: "Hard" } },
      restart: { es: "Nueva partida", en: "New game" },
      yourTurn: { es: "Tu turno", en: "Your turn" },
      thinking: { es: "La IA está pensando", en: "The AI is thinking" },
      won: { es: "¡Ganaste!", en: "You won!" },
      lost: { es: "Ganó la IA. ¿Otra?", en: "The AI won. Another one?" },
      draw: { es: "Empate", en: "Draw" },
      board: { es: "Tablero de damas", en: "Checkers board" },
      square: { es: "fila {r}, columna {c}", en: "row {r}, column {c}" },
      pieces: {
        b: { es: "ficha tuya", en: "your piece" }, B: { es: "dama tuya", en: "your king" },
        w: { es: "ficha de la IA", en: "AI piece" }, W: { es: "dama de la IA", en: "AI king" },
        " ": { es: "vacía", en: "empty" },
      },
    },
    chat: {
      open: { es: "Pregúntale a la IA", en: "Ask the AI" },
      title: { es: "Pregunta sobre Roy", en: "Ask about Roy" },
      hello: { es: "Soy un asistente de IA y respondo sobre la experiencia y los proyectos de Roy. Puedo equivocarme: para algo importante, escríbele directamente.", en: "I'm an AI assistant and I answer questions about Roy's experience and projects. I can make mistakes: for anything important, write to Roy directly." },
      placeholder: { es: "¿Ha trabajado con Docker?", en: "Has Roy worked with Docker?" },
      send: { es: "Enviar", en: "Send" },
      close: { es: "Cerrar", en: "Close" },
      error: { es: "No pude responder ahora. Escríbele a roybarrera508@gmail.com.", en: "I couldn't answer right now. Write to roybarrera508@gmail.com." },
      limit: { es: "Demasiadas preguntas seguidas. Prueba en unos minutos.", en: "Too many questions in a row. Try again in a few minutes." },
      waiting: { es: "Escribiendo", en: "Typing" },
    },
    architecture: {
      title: { es: "Arquitectura", en: "Architecture" },
      swipe: { es: "Desliza para ver el diagrama completo", en: "Swipe to see the full diagram" },
      alt: {
        es: "Diagrama: cliente React, API Gateway, siete microservicios, RabbitMQ y PostgreSQL por servicio",
        en: "Diagram: React client, API Gateway, seven microservices, RabbitMQ and one PostgreSQL per service",
      },
      services: {
        es: ["Identidad", "Catálogo", "Disponibilidad", "Reservas", "Pagos", "Notificaciones", "Reportes"],
        en: ["Identity", "Catalog", "Availability", "Bookings", "Payments", "Notifications", "Reports"],
      },
      client: { es: "Cliente", en: "Client" },
      events: { es: "RabbitMQ · eventos", en: "RabbitMQ · events" },
      database: { es: "PostgreSQL por servicio", en: "PostgreSQL per service" },
    },
    experience: {
      title: { es: "Experiencia", en: "Experience" },
      education: { es: "Formación y certificaciones", en: "Education and certifications" },
      next: { es: "Próxima parada", en: "Next stop" },
      nextStop: { es: "Tu equipo", en: "Your team" },
    },
    github: {
      title: { es: "GitHub en vivo", en: "GitHub live" },
      subtitle: { es: "Leído de la API pública de GitHub al abrir la página.", en: "Read from GitHub's public API when you open the page." },
      last: { es: "Último commit:", en: "Last commit:" },
      used: { es: "Lenguajes", en: "Languages" },
      recent: { es: "Último código subido", en: "Latest pushed code" },
      profile: { es: "Ver perfil completo", en: "View full profile" },
    },
    terminal: {
      title: "Terminal",
      subtitle: { es: "Para quien prefiere el teclado: escribe un comando o toca uno de abajo.", en: "For keyboard people: type a command or tap one below." },
      welcome: { es: 'Bienvenido. Escribe "help" para ver los comandos.', en: 'Welcome. Type "help" to see the commands.' },
      input: { es: "Comando de terminal", en: "Terminal command" },
      notFound: { es: 'comando no encontrado: {cmd}. Prueba con "help".', en: 'command not found: {cmd}. Try "help".' },
      langSet: { es: "✔ Idioma cambiado a español.", en: "✔ Language switched to English." },
      help: {
        es: [
          "Comandos disponibles:",
          "  whoami       quién soy",
          "  skills       mi stack técnico",
          "  projects     proyectos destacados",
          "  experience   dónde he trabajado",
          "  education    formación y certificaciones",
          "  contact      cómo contactarme",
          "  lang es|en   cambiar el idioma de la página",
          "  play         cargar el barco (juego)",
          "  sudo hire roy",
          "  clear        limpiar la terminal",
        ],
        en: [
          "Available commands:",
          "  whoami       who I am",
          "  skills       my tech stack",
          "  projects     featured projects",
          "  experience   where I've worked",
          "  education    education and certifications",
          "  contact      how to reach me",
          "  lang es|en   change the page language",
          "  play         load the ship (game)",
          "  sudo hire roy",
          "  clear        clear the terminal",
        ],
      },
      whoami: {
        es: ["Roy Barrera — desarrollador de software en Panamá.", "Full Stack · Backend · Agentes de IA · Ciberseguridad (aprendiendo).", "Me gusta el código limpio, la seguridad desde el diseño y entregar rápido."],
        en: ["Roy Barrera — software developer in Panama.", "Full Stack · Backend · AI agents · Cybersecurity (learning).", "I like clean code, security by design and shipping fast."],
      },
      hire: {
        es: ["[sudo] verificando credenciales... OK", "✔ Permiso concedido. Excelente decisión.", "→ Escríbeme a roybarrera508@gmail.com"],
        en: ["[sudo] checking credentials... OK", "✔ Permission granted. Excellent decision.", "→ Write to me at roybarrera508@gmail.com"],
      },
    },
    contact: {
      title: { es: "Hablemos", en: "Let's talk" },
      text: {
        es: "Estoy abierto a empleos, prácticas y proyectos. Cuéntame qué necesitas.",
        en: "I'm open to jobs, internships and projects. Tell me what you need.",
      },
      copy: { es: "Copiar email", en: "Copy email" },
      copied: { es: "Copiado", en: "Copied" },
      name: { es: "Tu nombre", en: "Your name" },
      topic: { es: "Motivo", en: "Reason" },
      topics: {
        es: ["Oportunidad de trabajo", "Proyecto", "Agendar una llamada", "Otro"],
        en: ["Job opportunity", "Project", "Schedule a call", "Other"],
      },
      when: { es: "Fecha y hora que te conviene", en: "Date and time that suits you" },
      message: { es: "Mensaje", en: "Message" },
      email: { es: "Enviar por email", en: "Send by email" },
      whatsapp: { es: "Enviar por WhatsApp", en: "Send on WhatsApp" },
      note: { es: "Se abre tu correo o WhatsApp con el mensaje ya escrito.", en: "Your email app or WhatsApp opens with the message already written." },
      from: { es: "De", en: "From" },
    },
    palette: {
      theme: { es: "Cambiar modo claro u oscuro", en: "Toggle light or dark mode" },
      name: { es: "Paleta de comandos", en: "Command palette" },
      placeholder: { es: "Escribe para buscar... (Esc para cerrar)", en: "Type to search... (Esc to close)" },
      empty: { es: "Sin resultados", en: "No results" },
      goTo: { es: "Ir a", en: "Go to" },
      section: { es: "sección", en: "section" },
      action: { es: "acción", en: "action" },
      external: { es: "externo", en: "external" },
      github: { es: "GitHub en vivo", en: "GitHub live" },
      switchLang: { es: "Switch to English", en: "Cambiar a español" },
      viewCv: { es: "Ver CV en línea", en: "View CV online" },
      open: { es: "Abrir", en: "Open" },
      email: { es: "Enviar email", en: "Send email" },
    },
    footer: { es: "Diseñado y construido con Next.js y Tailwind CSS", en: "Designed and built with Next.js and Tailwind CSS" },
    cv: {
      title: { es: "Currículum", en: "Résumé" },
      back: { es: "← Volver al portafolio", en: "← Back to portfolio" },
      other: { es: "English version", en: "Versión en español" },
      profile: { es: "Perfil", en: "Profile" },
      summary: {
        es: "Desarrollador de software con experiencia en frontend y backend. He construido agentes de IA con MCP, sistemas de microservicios y plataformas de cumplimiento, y migrado sistemas legacy en una institución universitaria. Trabajo con Scrum, control de versiones y revisiones de código.",
        en: "Software developer with frontend and backend experience. I have built AI agents with MCP, microservice systems and compliance platforms, and migrated legacy systems at a university. I work with Scrum, version control and code reviews.",
      },
      experience: { es: "Experiencia", en: "Experience" },
      projects: { es: "Proyectos destacados", en: "Featured projects" },
      education: { es: "Formación", en: "Education" },
      skills: { es: "Conocimientos técnicos", en: "Technical skills" },
      soft: { es: "Habilidades personales", en: "Personal skills" },
    },
  },
};

export function localize(value, lang) {
  if (Array.isArray(value)) return value.map((v) => localize(v, lang));
  if (value && typeof value === "object") {
    if ("es" in value && "en" in value) return localize(value[lang], lang);
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, localize(v, lang)]));
  }
  return value;
}

const content = { es: localize(raw, "es"), en: localize(raw, "en") };

export function getContent(lang) {
  return content[lang] ?? content.es;
}
