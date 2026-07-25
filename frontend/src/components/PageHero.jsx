export default function PageHero({ eyebrow, title, subtitle }) {
  return (
    <div className="mx-auto max-w-3xl px-5 md:px-8 pt-16 pb-10 text-center">
      <span className="text-xs tracked-wide uppercase text-gold">{eyebrow}</span>
      <h1 className="font-display text-4xl md:text-5xl text-sage-deep mt-3 mb-4">{title}</h1>
      {subtitle && (
        <p className="text-sm md:text-base text-ink/70 leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}
