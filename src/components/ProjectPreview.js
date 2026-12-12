import Image from 'next/image';

/**
 * Frosted-glass 16:9 screenshot frame. The aspect box reserves space before the image loads (no layout
 * shift); `object-top` keeps the top of the UI legible and the card's `group` hover adds a slow zoom.
 */
export default function ProjectPreview({ project, sizes, className = '' }) {
  if (!project.image) return null;
  return (
    <div className={`rounded-2xl border border-white/75 bg-white/45 p-1.5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.8),0_12px_32px_-18px_rgba(21,128,61,0.35)] backdrop-blur-sm ${className}`}>
      <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-ink/90">
        <Image
          src={project.image}
          alt={project.imageAlt ?? `${project.title} screenshot`}
          fill
          sizes={sizes}
          style={project.imagePosition ? { objectPosition: project.imagePosition } : undefined}
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-white/20" />
      </div>
    </div>
  );
}
