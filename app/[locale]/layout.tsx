import SiteLayout from '@components/SiteLayout/SiteLayout';
import { defaultLocale, isLocale, locales } from '@data/locales';
import { siteCopy } from '@data/site';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '@/styles/globals.css';

type LocaleParams = { params: Promise<{ locale: string }> };

export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export const generateMetadata = async ({ params }: LocaleParams): Promise<Metadata> => {
  const { locale } = await params;
  const copy = siteCopy[isLocale(locale) ? locale : defaultLocale];

  return {
    title: { default: copy.name, template: `%s | ${copy.name}` },
    description: copy.description,
    icons: { icon: '/icon' },
  };
};

export const viewport: Viewport = { themeColor: '#f8f7f5' };

const LocaleLayout = async ({ children, params }: LocaleParams & { children: ReactNode }) => {
  const { locale } = await params;
  return <SiteLayout locale={isLocale(locale) ? locale : defaultLocale}>{children}</SiteLayout>;
};

export default LocaleLayout;
