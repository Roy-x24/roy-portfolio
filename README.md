# Portafolio de Roy Barrera

Portafolio personal bilingüe (español e inglés) hecho con Next.js 16 y Tailwind CSS 4.
En vivo: https://roy-portfolio-peach.vercel.app

## Desarrollo

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Rutas

| Ruta | Contenido |
|---|---|
| `/` y `/en` | Portafolio en español e inglés |
| `/proyectos/[slug]` y `/en/projects/[slug]` | Ficha de cada proyecto |
| `/blog/[slug]` y `/en/blog/[slug]` | Artículos |
| `/cv` y `/en/cv` | CV imprimible en cada idioma |
| `/api/chat` | Chat con IA (opcional) |

## Editar el contenido

- `app/data/portfolio.js`: perfil, proyectos, experiencia y textos de la interfaz
- `app/data/cases.js`: problema, decisiones y resultado de cada proyecto
- `app/data/posts.js`: artículos del blog

Los textos traducibles se escriben así:

```js
title: { es: "Proyectos", en: "Projects" }
```

Un proyecto sin `repo` se muestra como código privado, con un botón para pedir una demo.

## Funciones que se activan en Vercel

- **Estadísticas:** pulsa Enable en la pestaña Analytics del proyecto y vuelve a desplegar.
  El evento `cv_download` solo se ve en los planes Pro y Enterprise.
- **Chat con IA:** añade la variable `ANTHROPIC_API_KEY` y vuelve a desplegar. Sin ella, el botón
  no aparece. Cada pregunta tiene un costo: fija un límite de gasto en la consola de Anthropic.

## Demos interactivas

- **Damas:** `app/lib/checkersEngine.js` es el motor de Damas AI compilado para el navegador. No se edita a mano.
- **Ataques a la IA:** `app/lib/guardrails.js` es el filtro de `agent/guardrails.py` de GymCoach AI. Si cambias uno, cambia el otro.
- **Reservas:** `app/lib/bookingSim.js` simula cupos, pagos y outbox.
- **Juego de la grúa:** `app/lib/craneGame.js`. Se abre desde el puente de la sección de contacto, con `play` en la terminal o con Ctrl K.

Sus textos están en `app/data/labs.js`.

## Diseño

El sitio es un diablo rojo, el bus panameño pintado a mano. El modo oscuro es el mismo bus de noche.

- `app/globals.css`: colores de día y de noche, y las franjas de color de cada sección (`band-*`)
- `app/components/art/`: ilustraciones en SVG (bus, gato, ciudad, puente y una por proyecto)
- `app/components/Hero.jsx`: tecnologías que salen en las ventanas del bus
- `app/lib/horn.js`: la corneta

Un proyecto nuevo sin captura necesita su dibujo en `app/components/art/ProjectArt.jsx`.

## Actualizar los PDF del CV

Tras cambiar el contenido, abre `/cv` y `/en/cv`, imprime como PDF (A4, sin encabezados)
y reemplaza `public/CV-Roy-Barrera-ES.pdf` y `public/CV-Roy-Barrera-EN.pdf`.
