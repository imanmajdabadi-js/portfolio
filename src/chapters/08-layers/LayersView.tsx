'use client';

import { useLocale, useFormatter, useTranslations } from 'next-intl';
import { useEffect, useRef, type CSSProperties } from 'react';
import { experienceStore, useExperience } from '@/experience/store';
import { scrollToChapter } from '@/experience/scroll';
import type { Locale } from '@/i18n/config';
import { localizeText } from '@/lib/mixedText';
import { LAYER_COUNT, activeLayer, explodeAmount, segmentCenter } from './math';

export interface LayerView {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

/**
 * Isometric tower of stacked slabs. Pure CSS 3D driven by the scroll progress: `--explode`
 * is written straight to the DOM from a store subscription (no React re-render per frame).
 * Slabs keep the document order in both LTR and RTL; only the active slab is lifted.
 */
function CardStack({ layers, active }: { layers: LayerView[]; active: number; dir: 'ltr' | 'rtl' }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const write = (p: number) => {
      ref.current?.style.setProperty('--explode', explodeAmount(p).toFixed(4));
    };
    write(experienceStore.getState().chapterProgress.layers);
    let last = -1;
    return experienceStore.subscribe((s) => {
      const p = s.chapterProgress.layers;
      if (p === last) return;
      last = p;
      write(p);
    });
  }, []);
  const mid = (layers.length - 1) / 2;

  return (
    <div
      aria-hidden="true"
      data-layers-cards
      className="relative mx-auto h-64 w-full max-w-sm overflow-hidden [perspective:1000px] sm:h-80"
    >
      <div
        ref={ref}
        className="absolute inset-0 [--explode:0] [transform-style:preserve-3d]"
        style={{
          transform: 'rotateX(58deg) rotateZ(-38deg)',
          ['--gap' as string]: 'calc(0.35rem + var(--explode) * 2.6rem)',
        } as CSSProperties}
      >
        {layers.map((l, i) => {
          const on = i === active;
          const z = (i - mid) * 1;
          return (
            <div
              key={l.id}
              data-active={on}
              className={`absolute start-1/2 top-1/2 h-40 w-52 rounded-xl border transition-[border-color,background-color,box-shadow] duration-300 motion-reduce:transition-none sm:h-44 sm:w-60 ${
                on
                  ? 'border-accent bg-surface-2 shadow-[0_0_32px_-8px_var(--color-accent)]'
                  : 'border-line bg-surface/80'
              }`}
              style={{
                transform: `translate(-50%, -50%) translateZ(calc(${z} * var(--gap) + ${on ? '0.8rem' : '0rem'}))`,
                zIndex: on ? 10 : undefined,
              }}
            >
              <span className={`absolute start-3 top-2 font-mono text-xs tabular-nums ${on ? 'text-accent' : 'text-muted'}`}>
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Sticky engineering-layers panel: ordered list, mini-map and (low tier) CSS 3D card stack. */
export function LayersView({ layers, dir }: { layers: LayerView[]; dir: 'ltr' | 'rtl' }) {
  const t = useTranslations('layers');
  const locale = useLocale() as Locale;
  const format = useFormatter();
  const active = useExperience((s) => activeLayer(s.chapterProgress.layers));
  const pad = (n: number) => format.number(n, { minimumIntegerDigits: 2, useGrouping: false });
  const total = Math.min(LAYER_COUNT, layers.length);

  // Allow wider column for RTL (Persian text is wider with Vazirmatn)
  const gridCols = dir === 'rtl' ? 'lg:grid-cols-[minmax(0,42rem)_1fr]' : 'lg:grid-cols-[minmax(0,32rem)_1fr]';

  return (
    <div className={`grid min-w-0 gap-6 ${gridCols}`}>
      <div className="flex min-w-0 gap-4">
        <ol aria-label={t('listLabel')} className="flex min-w-0 flex-1 flex-col gap-1">
          {layers.map((l, i) => {
            const on = i === active;
            return (
              <li
                key={l.id}
                aria-current={on ? 'step' : undefined}
                data-active={on}
                className={`min-w-0 border-s-2 ps-4 transition-colors duration-300 motion-reduce:transition-none ${
                  on ? 'border-accent' : 'border-line'
                }`}
              >
                <div className="flex items-baseline gap-3">
                  <span
                    className={`font-mono text-xs tabular-nums ${on ? 'text-accent' : 'text-muted'}`}
                  >
                    {on ? t('counter', { current: pad(i + 1), total: pad(total) }) : pad(i + 1)}
                  </span>
                  <h3
                    className={`break-words transition-[font-size] duration-300 motion-reduce:transition-none ${
                      on ? 'text-text text-xl font-semibold' : 'text-muted text-sm'
                    }`}
                  >
                    {localizeText(l.title, locale)}
                  </h3>
                </div>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 motion-reduce:transition-none ${
                    on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-text mt-2 text-sm break-words">
                      {localizeText(l.description, locale)}
                    </p>
                    <ul aria-label={t('skills')} className="mt-3 flex flex-wrap gap-2 pb-1">
                      {l.skills.map((s, k) => (
                        <li
                          key={k}
                          className="border-line text-muted max-w-full rounded-full border px-3 py-1 text-xs break-words"
                        >
                          {localizeText(s, locale)}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
        <nav aria-label={t('mapLabel')} className="shrink-0 self-center">
          <ul className="flex flex-col">
            {layers.map((l, i) => {
              const on = i === active;
              return (
                <li key={l.id}>
                  <button
                    type="button"
                    aria-label={t('goTo', { n: pad(i + 1), title: l.title })}
                    aria-current={on ? 'step' : undefined}
                    onClick={(e) => {
                      const btn = e.currentTarget;
                      scrollToChapter('layers', { offset: segmentCenter(i), duration: 0.8 });
                      // scrollToChapter moves focus to the heading; keep it on the tick.
                      btn.focus({ preventScroll: true });
                    }}
                    className="group relative flex h-6 w-9 items-center justify-end rounded-sm after:absolute after:-inset-x-1 after:-inset-y-2.5 after:content-['']"
                  >
                    <span
                      className={`group-hover:bg-accent block h-0.5 rounded-full transition-[width,background-color] duration-300 motion-reduce:transition-none ${
                        on ? 'bg-accent w-8' : 'bg-line w-4'
                      }`}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
      <CardStack layers={layers} active={active} dir={dir} />
    </div>
  );
}
