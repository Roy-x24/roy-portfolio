import { getContent } from "../data/portfolio";

// CV imprimible generado con los mismos datos del portafolio.
// Los PDF de /public se exportan desde aquí (ver README).
function Block({ title, children }) {
  return (
    <div className="mt-5 print:mt-3">
      <h2 className="border-b border-gray-300 pb-1 text-sm font-bold uppercase tracking-widest text-[#1d4e89]">
        {title}
      </h2>
      <div className="mt-2 space-y-2.5 print:mt-1.5 print:space-y-1.5">{children}</div>
    </div>
  );
}

export default function Resume({ lang }) {
  const { profile, experience, projects, education, skillGroups, softSkills, ui } = getContent(lang);
  const text = ui.cv;
  const linkText = (url) => url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");

  return (
    <div className="min-h-screen py-8 print:bg-white print:py-0">
      <nav className="mx-auto mb-6 flex max-w-[210mm] flex-wrap items-center justify-between gap-4 px-5 text-sm print:hidden">
        <a href={lang === "en" ? "/en" : "/"} className="link">
          {text.back}
        </a>
        <div className="flex items-center gap-5">
          <a href={lang === "en" ? "/cv" : "/en/cv"} className="link">
            {text.other}
          </a>
          <a
            href={profile.cv}
            download
            className="btn btn-solid"
          >
            {ui.nav.cv}
          </a>
        </div>
      </nav>

      <main className="mx-auto max-w-[210mm] bg-white p-6 text-[13px] leading-snug text-gray-800 sm:p-12 print:max-w-none print:p-0 print:text-[11.5px]">
        <h1 className="text-3xl font-extrabold text-gray-950">{profile.name}</h1>
        <p className="text-base font-semibold text-[#1d4e89]">{profile.title}</p>
        <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-gray-600">
          <span>{profile.location}</span>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={profile.whatsapp}>{profile.phone}</a>
          <a href={profile.linkedin}>{linkText(profile.linkedin)}</a>
          <a href={profile.github}>{linkText(profile.github)}</a>
        </p>

        <Block title={text.profile}>
          <p>{text.summary}</p>
        </Block>

        <Block title={text.experience}>
          {experience.map((job) => (
            <div key={job.org} className="break-inside-avoid">
              <h3 className="font-bold text-gray-950">{job.org}</h3>
              <p className="text-gray-600">{job.role}</p>
              <p className="mt-0.5">{job.summary}</p>
              <p className="text-gray-600">{job.bullets.join(" · ")}</p>
            </div>
          ))}
        </Block>

        <Block title={text.projects}>
          {projects
            .filter((p) => p.featured)
            .map((p) => (
              <div key={p.slug} className="break-inside-avoid">
                <h3 className="font-bold text-gray-950">
                  {p.title} <span className="font-normal text-gray-600">— {p.stack.join(", ")}</span>
                </h3>
                <p>{p.description}</p>
                {p.repo && (
                  <a href={p.repo} className="text-[#1d4e89]">
                    {linkText(p.repo)}
                  </a>
                )}
              </div>
            ))}
        </Block>

        <Block title={text.education}>
          {education.map((e) => (
            <div key={e.title} className="flex justify-between gap-4">
              <p>
                <strong className="text-gray-950">{e.title}</strong> — {e.org}
              </p>
              <span className="shrink-0 text-gray-600">{e.period ?? e.status}</span>
            </div>
          ))}
        </Block>

        <Block title={text.skills}>
          <ul className="space-y-1">
            {skillGroups.map((g) => (
              <li key={g.title}>
                <strong className="text-gray-950">{g.title}:</strong> {g.items.join(", ")}
              </li>
            ))}
            <li>
              <strong className="text-gray-950">{text.soft}:</strong> {softSkills.join(", ")}
            </li>
          </ul>
        </Block>
      </main>
    </div>
  );
}
