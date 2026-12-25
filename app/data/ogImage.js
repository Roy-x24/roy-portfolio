import { ImageResponse } from "next/og";
import Bus from "../components/art/Bus";
import { getContent } from "./portfolio";

// ImageResponse no lee woff2; Google entrega TTF si no reconoce el navegador
async function signFont() {
  try {
    const css = await (await fetch("https://fonts.googleapis.com/css?family=Shrikhand")).text();
    const res = await fetch(css.match(/url\((.+?\.ttf)\)/)[1]);
    if (!res.ok) return undefined;
    return [{ name: "Shrikhand", data: await res.arrayBuffer(), weight: 400, style: "normal" }];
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
const shadow = Array.from({ length: 6 }, (_, i) => `${i + 1}px ${i + 1}px 0 #1a1420`).join(", ");

// Tarjeta que se ve al compartir el enlace (LinkedIn, WhatsApp...)
export async function renderOgImage(lang, size) {
  const { profile } = getContent(lang);
  const [fonts, bus] = await Promise.all([signFont(), busImage()]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          color: "#1a1420",
          background: "linear-gradient(#35c4c7 25%, #ffe9a3 88%)",
          fontFamily: "Shrikhand",
        }}
      >
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 74, background: "#35303d", borderTop: "8px solid #f4efe2" }} />
        <div style={{ position: "absolute", top: 34, left: 60, fontSize: 62 }}>{profile.title}</div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={bus} alt="" width={1120} height={473} style={{ position: "absolute", left: 44, top: 134 }} />
        <div style={{ position: "absolute", left: 108, top: 308, width: 712, display: "flex", fontSize: 17, color: "#ffe45c" }}>
          {windows.map((x) => <div key={x} style={{ display: "flex", flex: 1, justifyContent: "center" }}>{x}</div>)}
        </div>
        <div style={{ position: "absolute", left: 110, top: 330, fontSize: 126, color: "#ffe27a", textShadow: shadow }}>{profile.name}</div>
      </div>
    ),
    { ...size, fonts }
  );
}
