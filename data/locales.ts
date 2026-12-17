export const locales = ['en', 'bg'] as const;
export type Locale = (typeof locales)[number];
export type Localized<T> = Record<Locale, T>;

export const defaultLocale: Locale = 'en';

export const languageNames: Localized<Localized<string>> = {
  en: { en: 'English', bg: 'Български' },
  bg: { en: 'Английски', bg: 'Български' },
};

export const isLocale = (value: unknown): value is Locale => value === 'en' || value === 'bg';

export const homeHref = (locale: Locale) => `/${locale}`;
export const workHref = (locale: Locale, slug: string) => `/${locale}/work/${slug}`;

export const localizePath = (path: string, locale: Locale) => {
  const [, currentLocale, ...segments] = path.split('/');
  return isLocale(currentLocale) ? ['', locale, ...segments].join('/') : homeHref(locale);
};
