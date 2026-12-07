'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import { experienceStore } from '@/experience/store';

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Scroll-driven 3D "letter" stack for the closing chapter. The three slabs fan out in depth
 * as the reader scrolls through chapter 10; `--p` is written straight to the DOM from a store
 * subscription (no React re-render per frame). Reduced motion keeps the stack flat.
 */
export function EmailStage({ email, label }: { email: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const write = () => {
      const { chapterProgress, reducedMotion } = experienceStore.getState();
      const p = reducedMotion ? 0.5 : clamp01(chapterProgress.connection);
      ref.current?.style.setProperty('--p', p.toFixed(4));
    };
    write();
    return experienceStore.subscribe(write);
  }, []);

  const slab =
    'absolute inset-0 rounded-2xl border backdrop-blur-sm transition-[border-color] duration-500 motion-reduce:transition-none';

  return (
    <div
      className="relative mx-auto my-10 h-56 w-full max-w-3xl [perspective:1200px] sm:my-16 sm:h-72"
      aria-hidden={false}
    >
      <div
        ref={ref}
        className="absolute inset-0 [--p:0] [transform-style:preserve-3d] motion-reduce:[transform:none]"
        style={
          {
            transform:
              'rotateX(calc(14deg - var(--p) * 10deg)) rotateY(calc(-18deg + var(--p) * 36deg))',
          } as CSSProperties
        }
      >
        <div
          aria-hidden="true"
          className={`${slab} border-line bg-surface/60`}
          style={{ transform: 'translateZ(calc(-90px - var(--p) * 90px)) translateX(calc(var(--p) * -40px))' }}
        />
        <div
          aria-hidden="true"
          className={`${slab} border-line bg-surface/80`}
          style={{ transform: 'translateZ(calc(-45px - var(--p) * 45px)) translateX(calc(var(--p) * -20px))' }}
        />
        <div
          className={`${slab} border-accent bg-surface-2/90 flex flex-col items-center justify-center gap-3 p-6 shadow-[0_0_48px_-12px_var(--color-accent)]`}
          style={{ transform: 'translateZ(calc(var(--p) * 30px))' }}
        >
          <span className="text-muted font-mono text-xs tracking-[0.3em] uppercase">{label}</span>
          <a
            href={`mailto:${email}`}
            dir="ltr"
            data-testid="contact-email"
            className="font-display text-text hover:text-accent focus-visible:outline-accent max-w-full break-all text-center text-2xl font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 sm:text-4xl"
          >
            {email}
          </a>
        </div>
      </div>
    </div>
  );
}
