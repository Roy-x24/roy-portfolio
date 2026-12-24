import { ImageResponse } from "next/og";
import { getContent } from "./portfolio";

const boxes = [
  ["React", "#1b6a50", "#fff"],
  ["Python", "#f2b632", "#10242e"],
  ["Docker", "#b5392a", "#fff"],
  ["MCP", "#1d4e89", "#fff"],
];

// Tarjeta que se ve al compartir el enlace (LinkedIn, WhatsApp...)
export async function renderOgImage(lang, size) {
  const { profile, ui } = getContent(lang);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          color: "#10242e",
          background: "#edf2f3",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", padding: "64px 80px 0" }}>
          <div style={{ fontSize: 120, fontWeight: 700, letterSpacing: -5, lineHeight: 1 }}>{profile.name}</div>
          <div style={{ fontSize: 44, color: "#1d4e89", marginTop: 16 }}>{profile.title}</div>
          <div style={{ fontSize: 28, color: "#49616c", marginTop: 20, lineHeight: 1.4 }}>{ui.hero.intro}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", padding: "0 80px", gap: 6 }}>
            {boxes.map(([name, background, color]) => (
              <div
                key={name}
                style={{ display: "flex", flex: 1, height: 100, alignItems: "center", justifyContent: "center", fontSize: 40, background, color }}
              >
                {name}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", height: 40, margin: "0 40px", background: "#10242e" }} />
          <div style={{ display: "flex", height: 44, background: "#2c6e8f" }} />
        </div>
      </div>
    ),
    size
  );
}
