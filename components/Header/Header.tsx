import BrandMark from '@components/BrandMark/BrandMark';
import HeaderNavigation from '@components/HeaderNavigation/HeaderNavigation';
import { homeHref, type Locale } from '@data/locales';
import { cvFiles, navSections, pdfDetails, siteCopy } from '@data/site';
import Link from 'next/link';
import styles from './Header.module.css';

const Header = ({ locale }: { locale: Locale }) => {
  const copy = siteCopy[locale];
  const home = homeHref(locale);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link className={styles.brand} href={home} prefetch={false}>
          <BrandMark size={34} />
          {copy.name}
        </Link>
        <HeaderNavigation
          locale={locale}
          menuLabel={copy.menu}
          languageLabel={copy.language}
          cvLabel={copy.cv}
          links={navSections.map((section) => ({
            href: section === 'contact' ? '#contact' : `${home}#${section}`,
            label: copy.navigation[section],
          }))}
          downloads={(['writer', 'full'] as const).map((kind) => ({
            href: cvFiles[kind],
            label: kind === 'writer' ? copy.writerCv : copy.fullCv,
            details: pdfDetails[locale][kind],
          }))}
        />
      </div>
    </header>
  );
};

export default Header;
