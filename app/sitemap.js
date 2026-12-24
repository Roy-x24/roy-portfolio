import { SITE_URL } from "./data/portfolio";
import { caseSlugs } from "./data/cases";
import { postSlugs } from "./data/posts";
import { cvPaths, homePaths, postPaths, projectPaths } from "./data/routes";

export default function sitemap() {
  const pages = [homePaths, cvPaths, ...caseSlugs.map(projectPaths), ...postSlugs.map(postPaths)];
  return pages.flatMap((paths) => {
    const languages = { es: SITE_URL + paths.es, en: SITE_URL + paths.en };
    return Object.values(languages).map((url) => ({ url, alternates: { languages } }));
  });
}
