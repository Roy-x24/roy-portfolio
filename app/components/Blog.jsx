"use client";
import { useLanguage } from "../i18n/LanguageProvider";
import { getPosts } from "../data/posts";
import { postPaths } from "../data/routes";
import Section from "./Section";

export default function Blog() {
  const { lang, t } = useLanguage();
  return (
    <Section id="blog" title={t.ui.blog.title} subtitle={t.ui.blog.subtitle} band="soft">
      <ul className="divide-y divide-line border-y border-line">
        {getPosts(lang).map((p) => (
          <li key={p.slug} className="group relative py-7">
            <h3 className="title text-[clamp(1.5rem,2.4vw,2rem)]">
              {/* Toda la fila se puede pulsar */}
              <a href={postPaths(p.slug)[lang]} className="after:absolute after:inset-0 group-hover:text-accent">{p.title}</a>
            </h3>
            <p className="mt-2 max-w-prose text-lg text-muted">{p.summary}</p>
            <p className="mt-2 text-[15px] text-muted">{p.minutes} min</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
