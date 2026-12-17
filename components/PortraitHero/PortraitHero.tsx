import ProjectImage from '@components/ProjectImage/ProjectImage';
import type { Locale } from '@data/locales';
import { portraits } from '@data/portraits';
import { siteCopy } from '@data/site';
import styles from './PortraitHero.module.css';

// The cover image can extend beyond the viewport width when the hero is tall.
const portraitSizes =
  '(max-width: 767px) max(100vw, clamp(26.5rem, 79.5svh - 4.75rem, 37.5rem)), max(100vw, clamp(58rem, 166.5svh - 10.5rem, 96rem))';

const PortraitHero = ({ locale }: { locale: Locale }) => {
  const copy = siteCopy[locale];
  const portrait = portraits.hero;
  const [givenName, surname] = copy.name.split(' ');

  return (
    <section className={styles.hero} aria-labelledby="name">
      <div className={styles.artwork}>
        <ProjectImage
          className={styles.portrait}
          src={portrait.src}
          width={portrait.width}
          height={portrait.height}
          mobile={portrait.mobile}
          alt={portrait.alt[locale]}
          sizes={portraitSizes}
          quality={90}
          priority
        />
      </div>
      <div className={styles.inner}>
        <p className={styles.role}>{copy.role}</p>
        <h1 className={styles.title} id="name">
          {givenName} <span>{surname}</span>
        </h1>
        <p className={styles.introduction}>
          {copy.introduction.map((part) =>
            typeof part === 'string' ? (
              part
            ) : (
              <a key={part.section} href={`#${part.section}`}>
                {part.text}
              </a>
            )
          )}
        </p>
        <a className={styles.workLink} href="#games">
          {copy.explorePortfolio} <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
};

export default PortraitHero;
