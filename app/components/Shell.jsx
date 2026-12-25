import { LanguageProvider } from "../i18n/LanguageProvider";
import Chat from "./Chat";
import CommandPalette from "./CommandPalette";
import CraneGame from "./CraneGame";
import Footer from "./Footer";
import Navbar from "./Navbar";
import SkipLink from "./SkipLink";

// Marco común de todas las páginas, menos el CV imprimible
export default function Shell({ lang, paths, titles, children }) {
  return (
    <LanguageProvider initialLang={lang} paths={paths} titles={titles}>
      <SkipLink />
      <CommandPalette />
      <CraneGame />
      <Navbar />
      <main id="contenido">{children}</main>
      <Footer />
      {/* El chat solo aparece si el despliegue tiene clave de la API */}
      {process.env.ANTHROPIC_API_KEY && <Chat />}
    </LanguageProvider>
  );
}
