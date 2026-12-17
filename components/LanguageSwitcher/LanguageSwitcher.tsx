'use client';

import MenuDisclosure from '@components/MenuDisclosure/MenuDisclosure';
import { type Locale, languageNames, localizePath } from '@data/locales';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import styles from './LanguageSwitcher.module.css';

const LanguageSwitcher = ({
  locale,
  label,
  onChoose,
}: {
  locale: Locale;
  label: string;
  onChoose: () => void;
}) => {
  const pathname = usePathname();
  const router = useRouter();
  const choices = [locale, locale === 'en' ? 'bg' : 'en'] as const;
  const names = languageNames[locale];

  return (
    <MenuDisclosure
      label={`${label} (${names[locale]})`}
      trigger={<span aria-hidden="true" className={`${styles.flag} ${styles[locale]}`} />}
      openOnHover
    >
      {(select) => (
        <ul className={styles.options}>
          {choices.map((choice) => {
            const href = localizePath(pathname, choice);
            const current = choice === locale;

            return (
              <li key={choice}>
                <Link
                  href={href}
                  prefetch={false}
                  hrefLang={choice}
                  lang={locale === 'bg' ? 'bg' : choice}
                  aria-current={current ? 'true' : undefined}
                  className={styles.option}
                  onNavigate={(event) => {
                    select();
                    onChoose();

                    const { search, hash } = window.location;
                    if (current || search || hash) {
                      event.preventDefault();
                      if (!current) router.push(`${href}${search}${hash}`);
                    }
                  }}
                >
                  <span aria-hidden="true" className={`${styles.flag} ${styles[choice]}`} />
                  {names[choice]}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </MenuDisclosure>
  );
};

export default LanguageSwitcher;
