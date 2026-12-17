'use client';

import { homeHref, type Locale } from '@data/locales';
import { navSections } from '@data/site';
import { useEffect } from 'react';

const sectionSelector = navSections.map((section) => `#${section}`).join(', ');
const scrollKeys = new Set(['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ']);

const SectionHash = ({ locale }: { locale: Locale }) => {
  useEffect(() => {
    const pathname = homeHref(locale);
    const sections = Array.from(document.querySelectorAll(sectionSelector));
    const footer = document.getElementById('contact');
    const root = document.documentElement;
    let knownHash = window.location.hash;
    let followingLink = Boolean(knownHash);
    let frame: number | undefined;
    let idle: number | undefined;

    const stopFollowingLink = () => {
      window.clearTimeout(idle);
      followingLink = false;
    };

    const waitForAnchorScroll = () => {
      // Smooth anchor jumps can pass other sections before reaching their destination.
      window.clearTimeout(idle);
      idle = window.setTimeout(stopFollowingLink, 150);
    };

    const onHashNavigation = () => {
      if (window.location.pathname !== pathname) return;
      knownHash = window.location.hash;
      followingLink = true;
      waitForAnchorScroll();
    };

    const onManualScroll = () => {
      knownHash = window.location.hash;
      stopFollowingLink();
    };

    const onScrollKey = (event: KeyboardEvent) => {
      if (scrollKeys.has(event.key)) onManualScroll();
    };

    const onScrollEnd = () => {
      if (!followingLink) return;
      if (frame !== undefined) window.cancelAnimationFrame(frame);
      frame = undefined;
      stopFollowingLink();
    };

    const updateHash = () => {
      frame = undefined;
      if (window.location.pathname !== pathname) return;
      if (window.location.hash !== knownHash) onHashNavigation();
      if (followingLink) {
        waitForAnchorScroll();
        return;
      }

      const offset = Number.parseFloat(window.getComputedStyle(root).scrollPaddingTop) || 0;
      let current = '';
      if (window.scrollY > 0) {
        const footerTop = footer?.getBoundingClientRect().top ?? window.innerHeight;
        const readingLine = Math.max(
          offset + 1,
          window.innerHeight / 3,
          footerTop < window.innerHeight ? footerTop - 1 : 0
        );
        for (const section of sections) {
          if (section.getBoundingClientRect().top > readingLine) break;
          current = section.id;
        }
        if (footer && window.scrollY + window.innerHeight >= root.scrollHeight - 1) {
          current = footer.id;
        }
      }

      const hash = current ? `#${current}` : '';
      if (hash === knownHash) return;
      knownHash = hash;
      window.history.replaceState(
        window.history.state,
        '',
        pathname + window.location.search + hash
      );
    };

    const onScroll = () => {
      frame ??= window.requestAnimationFrame(updateHash);
    };

    if (followingLink) waitForAnchorScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('scrollend', onScrollEnd);
    window.addEventListener('hashchange', onHashNavigation);
    window.addEventListener('popstate', onHashNavigation);
    window.addEventListener('wheel', onManualScroll, { passive: true });
    window.addEventListener('touchmove', onManualScroll, { passive: true });
    window.addEventListener('keydown', onScrollKey);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('scrollend', onScrollEnd);
      window.removeEventListener('hashchange', onHashNavigation);
      window.removeEventListener('popstate', onHashNavigation);
      window.removeEventListener('wheel', onManualScroll);
      window.removeEventListener('touchmove', onManualScroll);
      window.removeEventListener('keydown', onScrollKey);
      window.clearTimeout(idle);
      if (frame !== undefined) window.cancelAnimationFrame(frame);
    };
  }, [locale]);

  return null;
};

export default SectionHash;
