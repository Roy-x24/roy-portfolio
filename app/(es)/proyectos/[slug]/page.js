import CasePage from "../../../components/CasePage";
import { caseSlugs } from "../../../data/cases";
import { buildMetadata } from "../../../data/metadata";
import { getContent } from "../../../data/portfolio";
import { projectPaths } from "../../../data/routes";

export const dynamicParams = false;
export const generateStaticParams = () => caseSlugs.map((slug) => ({ slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { title, tagline } = getContent("es").projects.find((p) => p.slug === slug);
  return buildMetadata("es", { paths: projectPaths(slug), title, description: tagline });
}

export default async function Page({ params }) {
  return <CasePage lang="es" slug={(await params).slug} />;
}
