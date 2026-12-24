import { SITE_URL, getContent } from "../data/portfolio";
import About from "./About";
import Blog from "./Blog";
import Contact from "./Contact";
import Experience from "./Experience";
import GithubLive from "./GithubLive";
import HomeTop from "./HomeTop";
import Shell from "./Shell";
import Skills from "./Skills";
import Terminal from "./Terminal";

// Datos estructurados para que los buscadores identifiquen a la persona
function personSchema(lang) {
  const { profile, skillGroups } = getContent(lang);
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    url: SITE_URL,
    address: { "@type": "PostalAddress", addressCountry: "PA" },
    sameAs: [profile.github, profile.linkedin],
    knowsAbout: skillGroups.flatMap((g) => g.items),
  };
}

export default function HomePage({ lang }) {
  return (
    <Shell lang={lang}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema(lang)) }}
      />
      <HomeTop />
      <Experience />
      <Skills />
      <About />
      <GithubLive />
      <Blog />
      <Terminal />
      <Contact />
    </Shell>
  );
}
