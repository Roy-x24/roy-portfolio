"use client";
import { useLanguage } from "../i18n/LanguageProvider";
import { getPosts } from "../data/posts";
import { projectPaths } from "../data/routes";

function Block({ block }) {
  if (block.h) return <h2 className="pt-5 text-2xl font-extrabold">{block.h}</h2>;
  if (block.code)
    return <pre className="overflow-x-auto whitespace-pre-wrap rounded-2xl bg-surface p-5 font-mono text-sm">{block.code}</pre>;
  return <p>{block.p}</p>;
}

export default function Post({ slug }) {
  const { lang, t, section } = useLanguage();
  const post = getPosts(lang).find((p) => p.slug === slug);
  const project = t.projects.find((p) => p.slug === post.project);
  return (
    <article className="mx-auto max-w-3xl px-5 py-12 sm:px-8 md:py-20">
      <a href={section("blog")} className="link">{t.ui.blog.back}</a>
      <h1 className="sign mt-6 text-5xl md:text-7xl">{post.title}</h1>
      <p className="mt-5 text-xl text-muted">{post.summary}</p>
      <p className="mt-3 text-sm text-muted">{t.profile.name}, {post.minutes} min</p>
      <div className="mt-10 space-y-5 text-lg leading-relaxed">
        {post.body.map((b, i) => <Block key={i} block={b} />)}
      </div>
      <p className="mt-12 border-t-2 border-line pt-8">
        <a href={projectPaths(project.slug)[lang]} className="sign text-3xl hover:underline">{project.title}</a>
        <span className="block text-muted">{project.tagline}</span>
      </p>
    </article>
  );
}
