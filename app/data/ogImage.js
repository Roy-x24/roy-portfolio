import { ImageResponse } from "next/og";
import Bus from "../components/art/Bus";
import { getContent } from "./portfolio";

// ImageResponse no lee woff2; Google entrega TTF si no reconoce el navegador
async function font(name, weight) {
  const css = await (await fetch(`https://fonts.googleapis.com/css?family=${name}:${weight}`)).text();
  const res = await fetch(css.match(/url\((.+?\.ttf)\)/)[1]);
  if (!res.ok) throw new Error(`${name}: ${res.status}`);
  return { name, data: await res.arrayBuffer(), weight, style: "normal" };
}

async function loadFonts() {
  try {
    return await Promise.all([font("Shrikhand", 400), font("Archivo", 700)]);
  } catch {
    return undefined; // sin conexión: sale con la letra por defecto
  }
}

// El mismo bus de la portada, sin rótulos ni luces de noche
async function busImage() {
  const { renderToStaticMarkup } = await import("react-dom/server");
  const svg = renderToStaticMarkup(<Bus kind="long" name="" route="" />)
    .replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ')
    .replace(/class="(lights|puff)"/g, 'opacity="0"');
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

const windows = ["React", "Python", "Docker", "FastAPI", "n8n", "Next.js", "MCP"];
const shadow = Array.from({ length: 5 }, (_, i) => `${i + 1}px ${i + 1}px 0 #15181c`).join(", ");

// Tarjeta que se ve al compartir el enlace (LinkedIn, WhatsApp...)
export async function renderOgImage(lang, size) {
  const { profile } = getContent(lang);
  const [fonts, bus] = await Promise.all([loadFonts(), busImage()]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          color: "#15181c",
          background: "linear-gradient(#a5d9de 25%, #fcf0d2 88%)",
          fontFamily: "Archivo",
        }}
      >
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 74, background: "#3a3d43", borderTop: "6px solid #eceae3" }} />
        <div style={{ position: "absolute", top: 36, left: 60, fontSize: 72, fontWeight: 700, letterSpacing: -3 }}>{profile.title}</div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={bus} alt="" width={1120} height={473} style={{ position: "absolute", left: 44, top: 134 }} />
        <div style={{ position: "absolute", left: 108, top: 316, width: 712, display: "flex", fontSize: 18, color: "#fff" }}>
          {windows.map((x) => <div key={x} style={{ display: "flex", flex: 1, justifyContent: "center" }}>{x}</div>)}
        </div>
        <div style={{ position: "absolute", left: 106, top: 337, fontSize: 114, fontFamily: "Shrikhand", color: "#fff1c4", textShadow: shadow }}>{profile.name}</div>
      </div>
    ),
    { ...size, fonts }
  );
}
