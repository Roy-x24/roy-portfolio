import PostPage from "../../../components/PostPage";
import { buildMetadata } from "../../../data/metadata";
import { getPosts, postSlugs } from "../../../data/posts";
import { postPaths } from "../../../data/routes";

export const dynamicParams = false;
export const generateStaticParams = () => postSlugs.map((slug) => ({ slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { title, summary } = getPosts("es").find((p) => p.slug === slug);
  return buildMetadata("es", { paths: postPaths(slug), title, description: summary });
}

export default async function Page({ params }) {
  return <PostPage lang="es" slug={(await params).slug} />;
}
