import Script from 'next/script';
import { DEFAULT_THEME, THEME_STORAGE_KEY } from './tokens';

// Keep in sync with resolveTheme() in tokens.ts.
const script = `(function(){var t="${DEFAULT_THEME}";try{var s=localStorage.getItem("${THEME_STORAGE_KEY}");if(s==="dark"||s==="light"){t=s}else if(window.matchMedia("(prefers-color-scheme: light)").matches){t="light"}}catch(e){try{if(window.matchMedia("(prefers-color-scheme: light)").matches){t="light"}}catch(e2){}}document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t})();`;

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
