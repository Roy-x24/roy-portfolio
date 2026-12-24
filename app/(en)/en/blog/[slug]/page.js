import PostPage from "../../../../components/PostPage";
import { buildMetadata } from "../../../../data/metadata";
import { getPosts, postSlugs } from "../../../../data/posts";
import { postPaths } from "../../../../data/routes";

export const dynamicParams = false;
export const generateStaticParams = () => postSlugs.map((slug) => ({ slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { title, summary } = getPosts("en").find((p) => p.slug === slug);
  return buildMetadata("en", { paths: postPaths(slug), title, description: summary });
}

export default async function Page({ params }) {
  return <PostPage lang="en" slug={(await params).slug} />;
}
