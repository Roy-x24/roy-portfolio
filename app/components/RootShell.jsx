import { Archivo, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "../globals.css";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

// Se ejecuta antes de pintar para no mostrar un destello del tema equivocado
const themeScript = `(()=>{let t;try{t=localStorage.getItem("theme")}catch{}
document.documentElement.dataset.theme=t||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")})()`;

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#edf2f3" },
    { media: "(prefers-color-scheme: dark)", color: "#0e1a20" },
  ],
};

export default function RootShell({ lang, children }) {
  return (
    <html lang={lang} data-theme="light" suppressHydrationWarning>
      <body className={`${archivo.variable} ${geistMono.variable} antialiased`}>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
