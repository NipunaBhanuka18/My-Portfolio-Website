/**
 * Architecture-at-a-glance strip. Responds to the *card's* width via container queries:
 * a vertical flow in narrow cards, a horizontal connected node strip from 24rem (`@sm`).
 * The parent card must have the `@container` class.
 */
export default function Pipeline({ steps, label = 'Architecture pipeline' }) {
  if (!steps?.length) return null;

  return (
    <ol aria-label={label} className="flex flex-col gap-3 @sm:flex-row @sm:gap-0">
      {steps.map((step, i) => {
        const last = i === steps.length - 1;
        return (
          <li
            key={step}
            className="relative flex items-center gap-3 @sm:flex-1 @sm:flex-col @sm:items-center @sm:gap-2 @sm:px-1 @sm:text-center"
          >
            {/* Connector to the next node: vertical below the node, or horizontal to the right */}
            {!last && (
              <span
                aria-hidden="true"
                className="absolute left-3.5 top-7 -bottom-3 w-px bg-gradient-to-b from-accent/50 to-accent/15 @sm:top-3.5 @sm:bottom-auto @sm:left-[calc(50%+0.875rem)] @sm:right-[calc(-50%+0.875rem)] @sm:h-px @sm:w-auto @sm:bg-gradient-to-r"
              />
            )}
            <span className="relative z-10 flex size-7 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-white/80 font-mono text-[0.65rem] font-semibold text-accent-deep shadow-sm">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className="font-mono text-[0.72rem] font-medium leading-snug text-ink">{step}</span>
          </li>
        );
      })}
    </ol>
  );
}
