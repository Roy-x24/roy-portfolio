import { Archivo, Geist_Mono, Shrikhand } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "../globals.css";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });
const shrikhand = Shrikhand({ variable: "--font-shrikhand", subsets: ["latin"], weight: "400" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

// Se ejecuta antes de pintar para no mostrar un destello del tema equivocado
const themeScript = `(()=>{let t;try{t=localStorage.getItem("theme")}catch{}
document.documentElement.dataset.theme=t||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")})()`;

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#35c4c7" },
    { media: "(prefers-color-scheme: dark)", color: "#0b2430" },
  ],
};

export default function RootShell({ lang, children }) {
  return (
    <html lang={lang} data-theme="light" suppressHydrationWarning>
      <body className={`${archivo.variable} ${shrikhand.variable} ${geistMono.variable} antialiased`}>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
