"use client";
import { useLanguage } from "../i18n/LanguageProvider";
import { getPosts } from "../data/posts";
import { postPaths } from "../data/routes";
import Section from "./Section";

const paint = ["paint-teal", "paint-yellow"];

export default function Blog() {
  const { lang, t } = useLanguage();
  return (
    <Section id="blog" title={t.ui.blog.title} subtitle={t.ui.blog.subtitle}>
      <ul className="grid gap-5 md:grid-cols-2">
        {getPosts(lang).map((p, i) => (
          <li key={p.slug} className={`box ${paint[i % paint.length]} flex flex-col p-7 sm:p-9`}>
            <h3 className="sign text-[clamp(1.9rem,3.4vw,2.7rem)] !leading-[1.08]">
              {/* Todo el panel se puede pulsar */}
              <a href={postPaths(p.slug)[lang]} className="after:absolute after:inset-0 after:rounded-[18px] hover:underline hover:decoration-[3px]">{p.title}</a>
            </h3>
            <p className="mt-4 text-lg">{p.summary}</p>
            <p className="mt-auto pt-6 font-bold">{p.minutes} min</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
