import BrandMark from '@components/BrandMark/BrandMark';
import HeaderNavigation from '@components/HeaderNavigation/HeaderNavigation';
import { homeHref, type Locale } from '@data/locales';
import { navSections, siteCopy } from '@data/site';
import Link from 'next/link';
import styles from './Header.module.css';

const Header = ({ locale }: { locale: Locale }) => {
  const copy = siteCopy[locale];
  const home = homeHref(locale);
  const [givenName, ...surnameParts] = copy.name.split(' ');

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link className={styles.brand} href={home} prefetch={false}>
          <BrandMark size={34} locale={locale} />
          <span>
            <span className={styles.givenName}>{givenName}</span> {surnameParts.join(' ')}
          </span>
        </Link>
        <HeaderNavigation
          locale={locale}
          menuLabel={copy.menu}
          languageLabel={copy.language}
          links={navSections.map((section) => ({
            href: section === 'contact' ? '#contact' : `${home}#${section}`,
            label: copy.navigation[section],
          }))}
        />
      </div>
    </header>
  );
};

export default Header;
