import NotFoundPage from '@components/NotFoundPage/NotFoundPage';
import SiteLayout from '@components/SiteLayout/SiteLayout';
import { defaultLocale } from '@data/locales';
import { siteCopy } from '@data/site';
import type { Metadata } from 'next';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: `${siteCopy.en.notFoundTitle} | ${siteCopy.en.name}`,
  icons: { icon: '/icon' },
};

const GlobalNotFound = () => (
  <SiteLayout locale={defaultLocale}>
    <NotFoundPage locale={defaultLocale} />
  </SiteLayout>
);

export default GlobalNotFound;
