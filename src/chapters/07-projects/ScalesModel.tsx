/**
 * Scales of justice rendered as a pseudo-3D model beside the first project card.
 * Pure CSS 3D + SVG: no WebGL, no extra dependencies, and it follows currentColor so it
 * reads well in both the light and dark themes. The right pan is still being built, so it is
 * drawn as a dashed outline that gently pulses, signalling "work in progress".
 */
export function ScalesModel({ label }: { label?: string }) {
  return (
    <figure className="scales-model" aria-hidden={label ? undefined : true}>
      <style>{`
        .scales-model { margin: 0; display: grid; justify-items: center; gap: .5rem; }
        .scales-stage {
          width: 9rem; height: 9rem; perspective: 600px;
        }
        .scales-body {
          width: 100%; height: 100%;
          transform-style: preserve-3d;
          animation: scales-sway 7s ease-in-out infinite;
        }
        .scales-pulse { animation: scales-pulse 2.4s ease-in-out infinite; }
        @keyframes scales-sway {
          0%, 100% { transform: rotateX(14deg) rotateY(-18deg); }
          50%      { transform: rotateX(14deg) rotateY(18deg); }
        }
        @keyframes scales-pulse {
          0%, 100% { opacity: .35; }
          50%      { opacity: .9; }
        }
        @media (prefers-reduced-motion: reduce) {
          .scales-body, .scales-pulse { animation: none; }
        }
      `}</style>

      <div className="scales-stage">
        <div className="scales-body">
          <svg viewBox="0 0 120 120" className="h-full w-full text-accent" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            {/* Base */}
            <path d="M34 110 H86" strokeWidth="4" />
            <path d="M44 104 H76" strokeWidth="3" opacity=".6" />
            {/* Column */}
            <path d="M60 104 V22" strokeWidth="4" />
            {/* Top finial */}
            <circle cx="60" cy="18" r="4" fill="currentColor" stroke="none" />
            {/* Beam */}
            <path d="M22 30 H98" strokeWidth="4" />
            {/* Left pan: complete */}
            <path d="M22 30 L12 62 M22 30 L32 62" />
            <path d="M8 62 H36 Q34 74 22 74 Q10 74 8 62 Z" fill="currentColor" fillOpacity=".18" />
            {/* Right pan: unfinished, dashed and pulsing */}
            <g className="scales-pulse" strokeDasharray="4 4">
              <path d="M98 30 L88 62 M98 30 L108 62" />
              <path d="M84 62 H112 Q110 74 98 74 Q86 74 84 62 Z" />
            </g>
          </svg>
        </div>
      </div>

      {label && (
        <figcaption className="border-accent text-accent rounded-full border px-3 py-1 text-xs">
          {label}
        </figcaption>
      )}
    </figure>
  );
}
