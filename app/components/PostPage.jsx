import { getPosts } from "../data/posts";
import { postPaths } from "../data/routes";
import Post from "./Post";
import Shell from "./Shell";

export default function PostPage({ lang, slug }) {
  const title = (l) => getPosts(l).find((p) => p.slug === slug).title;
  return (
    <Shell lang={lang} paths={postPaths(slug)} titles={{ es: title("es"), en: title("en") }}>
      <Post slug={slug} />
    </Shell>
  );
}
