import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { localizeText } from '../mixedText';

const html = (text: string, locale: 'en' | 'fa') =>
  renderToStaticMarkup(<p>{localizeText(text, locale)}</p>);

describe('localizeText', () => {
  it('returns plain strings unchanged for English and Latin-free Persian', () => {
    expect(html('React and Next.js', 'en')).toBe('<p>React and Next.js</p>');
    expect(html('فقط متن فارسی', 'fa')).toBe('<p>فقط متن فارسی</p>');
  });

  it('wraps Latin phrases inside Persian copy with bdi lang="en"', () => {
    expect(html('وضعیت سمت سرور را با React Query مدیریت می‌کنم.', 'fa')).toBe(
      '<p>وضعیت سمت سرور را با <bdi lang="en">React Query</bdi> مدیریت می‌کنم.</p>',
    );
    expect(html('HTML، CSS و JavaScript در دوره', 'fa')).toBe(
      '<p><bdi lang="en">HTML</bdi>، <bdi lang="en">CSS</bdi> و <bdi lang="en">JavaScript</bdi> در دوره</p>',
    );
  });

  it('keeps versions and symbols inside the phrase', () => {
    expect(html('مهارت WCAG 2.1 AA و Next.js App Router', 'fa')).toBe(
      '<p>مهارت <bdi lang="en">WCAG 2.1 AA</bdi> و <bdi lang="en">Next.js App Router</bdi></p>',
    );
  });
});
