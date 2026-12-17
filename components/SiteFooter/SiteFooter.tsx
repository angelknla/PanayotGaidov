import BrandMark from '@components/BrandMark/BrandMark';
import { homeHref, type Locale } from '@data/locales';
import { contact, siteCopy } from '@data/site';
import Link from 'next/link';
import styles from './SiteFooter.module.css';

const SiteFooter = ({ locale }: { locale: Locale }) => {
  const copy = siteCopy[locale];

  return (
    <footer className={styles.footer} id="contact">
      <div className={styles.inner}>
        <Link
          aria-label={copy.name}
          className={styles.brand}
          href={homeHref(locale)}
          prefetch={false}
        >
          <BrandMark size={36} locale={locale} />
        </Link>
        <div className={styles.copy}>
          <h2>{copy.navigation.contact}</h2>
          <p>{copy.contactLine}</p>
        </div>
        <div className={styles.links}>
          <a href={`mailto:${contact.email}`}>{copy.emailLabel}</a>
          <a className={styles.iconLink} href={contact.linkedIn}>
            <svg role="img" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <title>{copy.linkedInLabel}</title>
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.047c.476-.9 1.637-1.85 3.369-1.85 3.601 0 4.266 2.37 4.266 5.455v6.286zM5.337 7.433a2.064 2.064 0 1 1 0-4.129 2.064 2.064 0 0 1 0 4.129zM7.119 20.452H3.555V9h3.564v11.452zM22.222 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.226.792 24 1.771 24h20.451C23.2 24 24 23.226 24 22.271V1.729C24 .774 23.2 0 22.222 0z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
