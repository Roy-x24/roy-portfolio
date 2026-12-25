// Título a la izquierda y contenido a la derecha; con `full`, el contenido va debajo.
// `band`: ink, soft o sky
export default function Section({ id, title, subtitle, children, band, full, className = "" }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className={`${band ? `band-${band}` : ""} px-5 py-16 sm:px-8 md:py-24 ${className}`}>
      <div className={`mx-auto max-w-[1176px] ${full ? "" : "grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.35fr)]"}`}>
        <div className={full ? "mb-10" : "self-start lg:sticky lg:top-24"}>
          <h2 id={`${id}-t`} className="title text-[clamp(2.3rem,4vw,3.25rem)]">{title}</h2>
          {subtitle && <p className="mt-3 max-w-xl text-lg text-muted">{subtitle}</p>}
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}
