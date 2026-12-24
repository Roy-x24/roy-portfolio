import { getContent } from "../data/portfolio";
import { projectPaths } from "../data/routes";
import CaseStudy from "./CaseStudy";
import Shell from "./Shell";

export default function CasePage({ lang, slug }) {
  const title = (l) => getContent(l).projects.find((p) => p.slug === slug).title;
  return (
    <Shell lang={lang} paths={projectPaths(slug)} titles={{ es: title("es"), en: title("en") }}>
      <CaseStudy slug={slug} />
    </Shell>
  );
}
