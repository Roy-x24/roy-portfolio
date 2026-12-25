// `band` pinta la franja completa: yellow, red, pink, ink o sky
export default function Section({ id, title, subtitle, children, band, className = "" }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className={`${band ? `band-${band}` : ""} px-5 py-16 sm:px-8 md:py-24 ${className}`}>
      <div className="mx-auto max-w-[1176px]">
        <h2 id={`${id}-t`} className="sign text-[clamp(2.9rem,8vw,6rem)]">{title}</h2>
        {subtitle && <p className="mt-4 max-w-2xl text-lg text-muted md:text-xl">{subtitle}</p>}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
