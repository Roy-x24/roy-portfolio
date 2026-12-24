"use client";
import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { getContent } from "../data/portfolio";
import { homePaths } from "../data/routes";

const LanguageContext = createContext(null);

// El idioma inicial lo decide la ruta. Al cambiarlo se actualiza la URL sin
// recargar, así no se pierde la posición en la página.
export function LanguageProvider({ initialLang, paths = homePaths, titles, children }) {
  const [lang, setLangState] = useState(initialLang);

  const setLang = useCallback(
    (next) => {
      setLangState(next);
      const { profile, ui } = getContent(next);
      document.documentElement.lang = next;
      document.title = titles ? `${titles[next]} | ${profile.name}` : ui.meta.title;
      window.history.replaceState(null, "", paths[next] + window.location.hash);
    },
    [paths, titles]
  );

  const value = useMemo(
    () => ({
      lang,
      setLang,
      t: getContent(lang),
      // En páginas interiores, "#proyectos" debe llevar a la portada
      section: (id) => (paths.es === homePaths.es ? `#${id}` : `${homePaths[lang]}#${id}`),
    }),
    [lang, setLang, paths]
  );
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
