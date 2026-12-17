import Header from '@components/Header/Header';
import SiteFooter from '@components/SiteFooter/SiteFooter';
import type { Locale } from '@data/locales';
import { siteCopy } from '@data/site';
import type { ReactNode } from 'react';

const SiteLayout = ({ children, locale }: { children: ReactNode; locale: Locale }) => (
  <html lang={locale} data-scroll-behavior="smooth">
    <body>
      <a className="skipLink" href="#main">
        {siteCopy[locale].skip}
      </a>
      <Header locale={locale} />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter locale={locale} />
    </body>
  </html>
);

export default SiteLayout;
