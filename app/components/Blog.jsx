"use client";
import { useLanguage } from "../i18n/LanguageProvider";
import { getPosts } from "../data/posts";
import { postPaths } from "../data/routes";
import Section from "./Section";

export default function Blog() {
  const { lang, t } = useLanguage();
  return (
    <Section id="blog" title={t.ui.blog.title} subtitle={t.ui.blog.subtitle} className="bg-surface">
      <ul className="grid gap-10 md:grid-cols-2">
        {getPosts(lang).map((p) => (
          <li key={p.slug} className="border-t-4 border-ink pt-5">
            <h3 className="text-2xl font-bold leading-tight">
              <a href={postPaths(p.slug)[lang]} className="hover:underline">{p.title}</a>
            </h3>
            <p className="mt-3 text-muted">{p.summary}</p>
            <p className="mt-3 text-sm text-muted">{p.minutes} min</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
