import { cn } from '@/lib/utils';

interface Props {
  /**
   * default  → static gradient orbs (no animation). Use everywhere with glass on top.
   * hero     → adds slow drift animation. Use only on Landing where there's no glass scrim above the orbs.
   * subtle   → static, lower opacity.
   */
  variant?: 'default' | 'subtle' | 'hero';
  className?: string;
}

/**
 * Layered aurora background — fixed, behind all content.
 *
 * Perf notes:
 *  - `isolation: isolate` + `contain: paint` keep this stacking context independent
 *    so its repaints don't propagate up the tree.
 *  - `transform: translateZ(0)` promotes each orb to its own GPU layer.
 *  - We do NOT animate orbs by default — animating large blurred elements
 *    underneath backdrop-filter glass forces the browser to re-blur every
 *    frame, which is the #1 source of jank. Only the `hero` variant animates,
 *    and only on the Landing page where there's no full-page glass scrim above it.
 *  - No `mix-blend-mode`, no SVG noise — both force the compositor onto a slow path.
 */
export default function AuroraBg({ variant = 'default', className }: Props) {
  const intensity = variant === 'hero' ? 1 : variant === 'subtle' ? 0.5 : 0.75;
  const animate = variant === 'hero';

  return (
    <div
      aria-hidden
      className={cn(
        'fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-ink-950',
        className,
      )}
      style={{
        isolation: 'isolate',
        contain: 'paint',
      }}
    >
      {/* radial fade at top — pure paint, no blur */}
      <div
        className="absolute inset-x-0 top-0 h-[60vh]"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(245,196,0,0.10), transparent 70%)',
        }}
      />

      {/* aurora orbs — large translucent gradients, GPU-promoted */}
      <Orb
        className={cn(animate && 'aurora-1')}
        x="-160px" y="-160px" size={520} blur={100}
        color={`rgba(245, 196, 0, ${0.18 * intensity})`}
      />
      <Orb
        className={cn(animate && 'aurora-2')}
        x="auto" right="-180px" y="33vh" size={600} blur={120}
        color={`rgba(255, 216, 64, ${0.10 * intensity})`}
      />
      <Orb
        className={cn(animate && 'aurora-3')}
        x="33vw" bottom="-200px" y="auto" size={500} blur={110}
        color={`rgba(245, 196, 0, ${0.08 * intensity})`}
      />

      {/* faint grid — single static layer, no blend mode */}
      <div
        className="absolute inset-0 bg-grid-faint bg-grid-32 opacity-50"
        style={{
          maskImage:
            'radial-gradient(ellipse at center, black 10%, transparent 75%)',
          WebkitMaskImage:
            'radial-gradient(ellipse at center, black 10%, transparent 75%)',
        }}
      />

      {/* vignette — pure radial gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.55) 100%)',
        }}
      />
    </div>
  );
}

function Orb({
  className, x, y, right, bottom, size, blur, color,
}: {
  className?: string;
  x?: string;
  y?: string;
  right?: string;
  bottom?: string;
  size: number;
  blur: number;
  color: string;
}) {
  return (
    <div
      className={cn('absolute rounded-full', className)}
      style={{
        left: x !== 'auto' ? x : undefined,
        top: y !== 'auto' ? y : undefined,
        right,
        bottom,
        height: `${size}px`,
        width: `${size}px`,
        background: color,
        filter: `blur(${blur}px)`,
        transform: 'translateZ(0)',
        willChange: className?.includes('aurora-') ? 'transform' : undefined,
      }}
    />
  );
}
