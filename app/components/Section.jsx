export default function Section({ id, title, subtitle, children, className = "" }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className={`px-5 py-16 sm:px-8 md:py-24 ${className}`}>
      <div className="mx-auto max-w-6xl">
        <h2 id={`${id}-t`} className="stencil text-5xl md:text-7xl">{title}</h2>
        {subtitle && <p className="mt-4 max-w-2xl text-lg text-muted">{subtitle}</p>}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
