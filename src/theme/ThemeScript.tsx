import Script from 'next/script';
import { DEFAULT_THEME } from './tokens';

const script = `(function(){document.documentElement.dataset.theme="${DEFAULT_THEME}";document.documentElement.style.colorScheme="${DEFAULT_THEME}"})();`;

/** Render inside <head> of [locale]/layout.tsx; set suppressHydrationWarning on <html>. */
/* eslint-disable @next/next/no-before-interactive-script-outside-document */
// This module is rendered by an App Router root layout, where beforeInteractive is supported.
export function ThemeScript() {
  return (
    <Script
      id="theme-init"
      strategy="beforeInteractive"
      dangerouslySetInnerHTML={{ __html: script }}
    />
  );
}
/* eslint-enable @next/next/no-before-interactive-script-outside-document */
