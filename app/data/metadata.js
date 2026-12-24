import { SITE_URL, getContent } from "./portfolio";
import { homePaths } from "./routes";

export function buildMetadata(lang, { paths = homePaths, title, description } = {}) {
  const { profile, ui } = getContent(lang);
  const fullTitle = title ? `${title} | ${profile.name}` : ui.meta.title;
  const text = description ?? ui.meta.description;

  const images = [{ url: `/og/${lang}`, width: 1200, height: 630, alt: profile.name }];

  return {
    metadataBase: new URL(SITE_URL),
    title: fullTitle,
    description: text,
    alternates: { canonical: paths[lang], languages: { ...paths, "x-default": paths.es } },
    openGraph: {
      title: fullTitle,
      description: text,
      url: paths[lang],
      type: "website",
      locale: lang === "en" ? "en_US" : "es_PA",
      images,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description: text, images },
  };
}
