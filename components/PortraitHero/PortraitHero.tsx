import ProjectImage from '@components/ProjectImage/ProjectImage';
import type { Locale } from '@data/locales';
import { portraits } from '@data/portraits';
import { siteCopy } from '@data/site';
import styles from './PortraitHero.module.css';

// A tall panel can draw more source width than the portion visible after cropping.
const portraitSizes =
  '(max-width: 767px) max(100vw - 2.5rem, clamp(23.25rem, 60svh - 2.6rem, 29.5rem)), max(75vw, clamp(53.25rem, 132svh - 5.5rem, 72.5rem))';

const PortraitHero = ({ locale }: { locale: Locale }) => {
  const copy = siteCopy[locale];
  const portrait = portraits.hero;
  const [givenName, surname] = copy.name.split(' ');

  return (
    <section className={styles.hero} aria-labelledby="name">
      <div className={styles.frame}>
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
      </div>
    </section>
  );
};

export default PortraitHero;
