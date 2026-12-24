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

## Demo de damas

`app/lib/checkersEngine.js` es el motor de Damas AI compilado para el navegador. No se edita a mano.

## Actualizar los PDF del CV

Tras cambiar el contenido, abre `/cv` y `/en/cv`, imprime como PDF (A4, sin encabezados)
y reemplaza `public/CV-Roy-Barrera-ES.pdf` y `public/CV-Roy-Barrera-EN.pdf`.
