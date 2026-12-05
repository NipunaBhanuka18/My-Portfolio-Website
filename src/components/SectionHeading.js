export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="max-w-2xl">
      <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent-deep">{eyebrow}</p>
      <h2 className="mt-3 text-[clamp(1.875rem,4vw,2.75rem)] font-bold leading-[1.1] tracking-tight">{title}</h2>
      {description && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{description}</p>}
    </div>
  );
}
