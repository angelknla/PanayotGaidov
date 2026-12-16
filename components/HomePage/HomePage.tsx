import PortraitHero from '@components/PortraitHero/PortraitHero';
import ProjectImage from '@components/ProjectImage/ProjectImage';
import { type Locale, workHref } from '@data/locales';
import { portraits } from '@data/portraits';
import { screenCredits, siteCopy } from '@data/site';
import { featuredWork, otherWorks, type Work } from '@data/works';
import Link from 'next/link';
import styles from './HomePage.module.css';

const projectImageSizes =
  '(min-width: 82rem) 37rem, (min-width: 52rem) 46vw, min(92vw, 100vw - 2.5rem)';
const featureImageSizes = '(min-width: 82rem) 75rem, min(92vw, 100vw - 2.5rem)';

const HomePage = ({ locale }: { locale: Locale }) => {
  const copy = siteCopy[locale];

  const renderProject = (work: Work) => {
    const text = work.copy[locale];
    const featured = work === featuredWork;
    const href = workHref(locale, work.slug);
    const titleId = `title-${work.slug}`;
    const Title = featured ? 'h3' : 'h4';
    const actionClass = `action-link ${styles.projectAction}`;
    const tiles = (
      <>
        <div className={styles.projectCopy}>
          <p className={styles.kind}>{text.type}</p>
          <Title id={titleId} lang="en">
            {work.title}
          </Title>
          {featured && (
            <div className={styles.credit}>
              <p>{text.role}</p>
              <p>{featuredWork.facts[locale].join(' · ')}</p>
            </div>
          )}
          <p className={styles.summary}>{text.summary}</p>
          {featured ? (
            <Link className={actionClass} href={href} prefetch={false}>
              {copy.featuredAction} <span aria-hidden="true">→</span>
            </Link>
          ) : (
            <span className={actionClass} aria-hidden="true">
              {copy.openWork} <span>→</span>
            </span>
          )}
        </div>
        {work.artwork ? (
          <figure className={styles.projectFrame}>
            <ProjectImage
              {...work.artwork}
              className={styles.projectImage}
              alt={work.artwork.alt[locale]}
              sizes={featured ? featureImageSizes : projectImageSizes}
            />
          </figure>
        ) : (
          <blockquote className={styles.projectExcerpt} lang="en">
            <p>“{work.preview}”</p>
          </blockquote>
        )}
      </>
    );

    return featured ? (
      <article className={styles.featuredFilm}>{tiles}</article>
    ) : (
      <Link
        aria-labelledby={titleId}
        className={`${styles.projectRow} ${styles.projectLink}`}
        href={href}
        prefetch={false}
      >
        {tiles}
      </Link>
    );
  };

  return (
    <>
      <PortraitHero locale={locale} />
      <div className={styles.page}>
        <section
          className={styles.credits}
          id="screen-credits"
          aria-labelledby="screen-credits-title"
        >
          <h2 id="screen-credits-title">{copy.screenCredits}</h2>
          <ul className={styles.creditList}>
            {screenCredits.map((credit) => (
              <li key={credit.title}>
                <h3 className={styles.creditTitle} lang="en">
                  {credit.title}
                </h3>
                <p className={styles.credit}>{credit.credit[locale]}</p>
                <p className={styles.summary}>{credit.description[locale]}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.work} id="work" aria-labelledby="work-title">
          <h2 id="work-title">{copy.workTitle}</h2>
          {renderProject(featuredWork)}
          <section className={styles.moreWork} aria-labelledby="other-work">
            <h3 id="other-work" className={styles.workCategory}>
              {copy.moreWork}
            </h3>
            <ul className={styles.projectGallery}>
              {otherWorks.map((work) => (
                <li key={work.slug}>{renderProject(work)}</li>
              ))}
            </ul>
          </section>
        </section>

        <section id="about" className={styles.about} aria-labelledby="about-title">
          <div className={styles.aboutCopy}>
            <h2 id="about-title">{copy.navigation.about}</h2>
            <p>{copy.about}</p>
            <h3 className={styles.educationHeading}>{copy.educationTitle}</h3>
            <ul className={styles.education}>
              {copy.education.map(({ course, institution }) => (
                <li key={institution}>
                  <span>{course}</span>
                  <span className={styles.credit}>{institution}</span>
                </li>
              ))}
            </ul>
          </div>
          <figure className={styles.aboutPortraits}>
            {portraits.about.map(({ src, width, height, alt }) => (
              <ProjectImage
                key={alt.en}
                className={styles.aboutPortrait}
                src={src}
                width={width}
                height={height}
                alt={alt[locale]}
                sizes="(min-width: 82rem) 16rem, (min-width: 52rem) 23vw, min(52vw, 16rem)"
                quality={90}
              />
            ))}
          </figure>
        </section>
      </div>
    </>
  );
};

export default HomePage;
