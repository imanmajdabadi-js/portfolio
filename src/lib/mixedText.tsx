import type { ReactNode } from 'react';
import type { Locale } from '@/i18n/config';

// Latin-script phrases: a Latin-initial token plus following Latin/number tokens separated by
// whitespace (e.g. "React Query", "Next.js App Router", "WCAG 2.1 AA", "prefers-reduced-motion").
const LATIN_PHRASE =
  /[A-Za-z][A-Za-z0-9+#./'’_-]*(?:\s+[A-Za-z0-9][A-Za-z0-9+#./'’_-]*)*/g;

/**
 * Annotates Latin-script runs inside Persian YAML content with `lang="en"` and `<bdi>` bidi
 * isolation, so screen readers switch language and mixed-direction text keeps its order.
 * English content and Persian strings without Latin runs are returned unchanged (plain strings).
 */
export function localizeText(text: string, locale: Locale): ReactNode {
  if (locale !== 'fa' || !text) return text;
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(LATIN_PHRASE)) {
    const start = match.index ?? 0;
    if (start > last) parts.push(text.slice(last, start));
    parts.push(
      <bdi key={`latin-${start}`} lang="en">
        {match[0]}
      </bdi>,
    );
    last = start + match[0].length;
  }
  if (last === 0) return text;
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}
