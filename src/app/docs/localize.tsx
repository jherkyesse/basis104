import type { ReactNode } from 'react';
import { useLocale } from 'components';
import type { Locale } from 'components';
import { ja, zhTW } from './pageText';

const tables: Record<Locale, Record<string, string> | null> = {
  en: null,
  'zh-TW': zhTW,
  ja,
};

/** The page text in the docs language; text without a translation stays English. */
export function translate<T extends ReactNode>(
  text: T,
  locale: Locale,
): T | string {
  const table = tables[locale];
  if (!table || typeof text !== 'string') return text;
  return table[text] ?? text;
}

// ---- Demo text ----------------------------------------------------------------
// The docs app sets the language before it renders a page, and remounts the
// page when the language changes, so demo text can be translated with a plain
// call, even in data built outside a component.
let docsLocale: Locale = 'en';

/** Called by the docs app while it renders, before the page. */
export function setDocsLocale(locale: Locale) {
  docsLocale = locale;
}

/** A demo string (a label, an option, a column title) in the docs language. */
export function tr(text: string): string {
  return translate(text, docsLocale) as string;
}

/**
 * Demo data that holds text: built once per language and then reused, so a
 * column list or an option list keeps the same identity between renders.
 */
export function perLocale<T>(make: () => T): () => T {
  const cache = new Map<Locale, T>();
  return () => {
    let value = cache.get(docsLocale);
    if (value === undefined) {
      value = make();
      cache.set(docsLocale, value);
    }
    return value;
  };
}

/** Text of a page's own prose in all three languages, for inline markup. */
export interface Localized {
  en: ReactNode;
  zh: ReactNode;
  ja: ReactNode;
}

/** Shows the version of the text for the docs language. */
export function L({ en, zh, ja: jaText }: Localized) {
  const { locale } = useLocale();
  if (locale === 'zh-TW') return zh;
  if (locale === 'ja') return jaText;
  return en;
}

/** Translates one English string from the page-text tables. */
export function T({ children }: { children: string }) {
  const { locale } = useLocale();
  return translate(children, locale);
}
