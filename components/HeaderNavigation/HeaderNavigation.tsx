'use client';

import LanguageSwitcher from '@components/LanguageSwitcher/LanguageSwitcher';
import MenuDisclosure from '@components/MenuDisclosure/MenuDisclosure';
import type { Locale } from '@data/locales';
import Link from 'next/link';
import { useEffect, useEffectEvent, useId, useRef, useState } from 'react';
import styles from './HeaderNavigation.module.css';

type NavigationLink = { href: string; label: string };
type DownloadLink = NavigationLink & { details: string };

type HeaderNavigationProps = {
  locale: Locale;
  menuLabel: string;
  languageLabel: string;
  cvLabel: string;
  links: readonly NavigationLink[];
  downloads: readonly DownloadLink[];
};

const HeaderNavigation = ({
  locale,
  menuLabel,
  languageLabel,
  cvLabel,
  links,
  downloads,
}: HeaderNavigationProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigationId = useId();
  const navigation = useRef<HTMLElement>(null);
  const mobileTrigger = useRef<HTMLButtonElement>(null);

  const closeNavigation = () => {
    if (mobileOpen) mobileTrigger.current?.focus();
    setMobileOpen(false);
  };

  const onEscape = useEffectEvent((event: KeyboardEvent) => {
    if (event.key === 'Escape') closeNavigation();
  });

  useEffect(() => {
    if (!mobileOpen) return;

    const closeOnOutsidePress = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !navigation.current?.contains(event.target) &&
        !mobileTrigger.current?.contains(event.target)
      ) {
        setMobileOpen(false);
      }
    };

    const closeOnEscape = (event: KeyboardEvent) => onEscape(event);
    document.addEventListener('pointerdown', closeOnOutsidePress);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsidePress);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [mobileOpen]);

  return (
    <>
      <button
        type="button"
        className={styles.mobileTrigger}
        ref={mobileTrigger}
        aria-expanded={mobileOpen}
        aria-controls={navigationId}
        onClick={() => setMobileOpen((current) => !current)}
      >
        {menuLabel}
        <span className={styles.menuIcon} aria-hidden="true" />
      </button>

      <nav ref={navigation} className={styles.nav} data-open={mobileOpen} id={navigationId}>
        <div className={styles.sectionLinks}>
          {links.map(({ href, label }) => (
            <Link key={href} href={href} prefetch={false} onClick={closeNavigation}>
              {label}
            </Link>
          ))}
        </div>
        <div className={styles.actions}>
          <MenuDisclosure
            label={cvLabel}
            trigger={
              <>
                CV <span aria-hidden="true" className={styles.chevron} />
              </>
            }
            variant="text"
          >
            {(select) => (
              <ul className={styles.downloads}>
                {downloads.map(({ href, label, details }) => (
                  <li key={href}>
                    <a
                      href={href}
                      download
                      onClick={() => {
                        select();
                        closeNavigation();
                      }}
                    >
                      <span>{label}</span>
                      <small>{details}</small>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </MenuDisclosure>
          <LanguageSwitcher locale={locale} label={languageLabel} onChoose={closeNavigation} />
        </div>
      </nav>
    </>
  );
};

export default HeaderNavigation;
