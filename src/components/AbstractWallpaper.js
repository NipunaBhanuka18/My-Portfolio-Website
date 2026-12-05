/**
 * Fixed abstract-shapes wallpaper behind the whole site. Server-rendered, no client JS.
 *
 * Layers, back to front:
 *   1. Sage-mist base (#E5ECE5)
 *   2. Three soft colour fields (sage, sand-cream, eucalyptus) drifting on slow keyframes
 *   3. Oversized architectural "frosted glass" shapes around the edges: a rotated
 *      rounded square, a concentric glass ring, a floating capsule, and a small pebble.
 *      Shapes further back get a slight static blur for depth of field.
 *   4. Ultra-fine paper grain
 *
 * Performance: every animation changes `transform` only, so it runs on the compositor.
 * The glass look comes from translucent fills, white borders and a specular top edge
 * rather than `backdrop-filter`. A backdrop blur over drifting gradients would have to
 * be recomputed every frame, and blurring an already-soft gradient looks the same.
 * Static `filter: blur()` on a shape is rasterised once and then only moved.
 */

const FIELDS = [
  {
    // Botanical sage
    className: '-left-[16vmax] -top-[18vmax] size-[64vmax] animate-[drift-a_36s_ease-in-out_infinite]',
    color: 'rgb(167 215 184 / 0.45)',
  },
  {
    // Warm sand-cream
    className: 'right-[-22vmax] top-[24vh] size-[60vmax] animate-[drift-b_42s_ease-in-out_infinite]',
    color: 'rgb(239 228 206 / 0.6)',
  },
  {
    // Misty eucalyptus
    className: '-bottom-[22vmax] left-[10vw] size-[62vmax] animate-[drift-c_38s_ease-in-out_infinite]',
    color: 'rgb(178 219 213 / 0.45)',
  },
];

// Shared "optical glass" finish for the architectural shapes.
const glassFinish =
  'border border-white/60 bg-[linear-gradient(140deg,rgb(255_255_255/0.38),rgb(255_255_255/0.08)_55%,rgb(255_255_255/0.18))] shadow-[inset_0_1px_0_0_rgb(255_255_255/0.85),0_30px_80px_-40px_rgb(17_28_24/0.25)]';

export default function AbstractWallpaper() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#E5ECE5]">
      {/* 1. Soft colour fields */}
      {FIELDS.map(({ className, color }) => (
        <div
          key={color}
          className={`absolute rounded-full will-change-transform ${className}`}
          style={{ background: `radial-gradient(circle at center, ${color} 0%, ${color} 25%, transparent 68%)` }}
        />
      ))}

      {/* 2. Architectural glass shapes */}
      {/* Large rotated rounded square, top-right (crisp, foreground) */}
      <div className="absolute -right-[9vmax] top-[7vh] rotate-[18deg]">
        <div
          className={`size-[38vmax] rounded-[4rem] will-change-transform animate-[bob_26s_ease-in-out_infinite] ${glassFinish}`}
        />
      </div>

      {/* Sweeping glass ring, bottom-left, with an inner concentric ring */}
      <div className="absolute -bottom-[16vmax] -left-[14vmax]">
        <div className="relative size-[50vmax] rounded-full border border-emerald-900/[0.06] bg-white/15 shadow-[inset_0_1px_0_0_rgb(255_255_255/0.7)] will-change-transform animate-[bob_32s_ease-in-out_infinite_reverse]">
          <div className="absolute inset-[14%] rounded-full border border-white/50" />
          <div className="absolute inset-[30%] rounded-full border border-emerald-900/[0.05] bg-white/10" />
        </div>
      </div>

      {/* Floating capsule, left-centre (slightly out of focus: mid-ground) */}
      <div className="absolute left-[4vw] top-[38vh] -rotate-[24deg]">
        <div
          className={`h-[12vmax] w-[34vmax] rounded-full blur-[1.5px] will-change-transform animate-[bob_22s_ease-in-out_infinite_2s] ${glassFinish}`}
        />
      </div>

      {/* Small organic pebble, lower-right (furthest back: softest focus) */}
      <div className="absolute bottom-[14vh] right-[16vw] rotate-[12deg]">
        <div className="size-[14vmax] rounded-[46%_54%_58%_42%/52%_44%_56%_48%] blur-[3px] border border-white/50 bg-[linear-gradient(160deg,rgb(167_215_184/0.55),rgb(239_228_206/0.45))] will-change-transform animate-[bob_28s_ease-in-out_infinite_4s]" />
      </div>

      {/* 3. Paper grain */}
      <div className="bg-grain absolute inset-0 opacity-[0.025]" />
    </div>
  );
}
