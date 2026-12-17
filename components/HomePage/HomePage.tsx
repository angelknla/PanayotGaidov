import FilmPreview from '@components/FilmPreview/FilmPreview';
import PortraitHero from '@components/PortraitHero/PortraitHero';
import ProjectImage from '@components/ProjectImage/ProjectImage';
import SectionHash from '@components/SectionHash/SectionHash';
import { type Locale, workHref } from '@data/locales';
import { portraits } from '@data/portraits';
import { cvFiles, pdfDetails, screenCredits, screenCreditsAnchor, siteCopy } from '@data/site';
import { featuredWork, type Work, works } from '@data/works';
import Link from 'next/link';
import styles from './HomePage.module.css';

const projectImageSizes =
  '(min-width: 82rem) 37rem, (min-width: 52rem) 46vw, min(92vw, 100vw - 2.5rem)';
const featureImageSizes = '(min-width: 82rem) 75rem, min(92vw, 100vw - 2.5rem)';

const gameWorks = works.filter(({ section }) => section === 'games');
const fictionWorks = works.filter(({ section }) => section === 'fiction');

const HomePage = ({ locale }: { locale: Locale }) => {
  const copy = siteCopy[locale];

  const renderProject = (work: Work) => {
    const text = work.copy[locale];
    const title = work.title[locale];
    const featured = work.section === 'film-tv';
    const titleId = `title-${work.slug}`;

    const card = (
      <Link
        aria-labelledby={titleId}
        className={`${featured ? styles.featuredFilm : styles.projectRow} ${styles.projectLink}`}
        href={workHref(locale, work.slug)}
        prefetch={false}
      >
        <div className={styles.projectCopy}>
          <p className={styles.kind}>{text.type}</p>
          <h3 id={titleId} lang={title === work.title.en ? 'en' : locale}>
            {title}
          </h3>
          {featured && work.facts && (
            <div className={styles.credit}>
              <p>{text.role}</p>
              <p>{work.facts[locale].join(' · ')}</p>
            </div>
          )}
          <p className={styles.summary}>{text.summary}</p>
          <span className={`action-link ${styles.projectAction}`} aria-hidden="true">
            {featured ? copy.featuredAction : copy.openWork} <span>→</span>
          </span>
        </div>
        {work.artwork ? (
          <figure className={styles.projectFrame} data-preview-still={featured || undefined}>
            <ProjectImage
              {...work.artwork}
              className={styles.projectImage}
              alt={work.artwork.alt[locale]}
              sizes={featured ? featureImageSizes : projectImageSizes}
            />
          </figure>
        ) : (
          <blockquote className={styles.projectExcerpt}>
            <p>{locale === 'bg' ? `„${work.preview.bg}“` : `“${work.preview.en}”`}</p>
          </blockquote>
        )}
      </Link>
    );

    if (work.artwork && work.filmDetails) {
      return (
        <FilmPreview
          className={styles.featurePreview}
          title={title}
          videoId={work.filmDetails.vimeoId}
          startSeconds={work.filmDetails.previewStartSeconds}
        >
          {card}
        </FilmPreview>
      );
    }

    return card;
  };

  return (
    <>
      <SectionHash locale={locale} />
      <PortraitHero locale={locale} />
      <div className={styles.page}>
        <section className={styles.work} id="work" aria-labelledby="games">
          <h2 id="games">{copy.navigation.games}</h2>
          <ul className={styles.projectGallery}>
            {gameWorks.map((work) => (
              <li key={work.slug}>{renderProject(work)}</li>
            ))}
          </ul>
          <div className={styles.sectionActions}>
            <a className="action-link action-button" href="#fiction">
              {copy.exploreFiction} <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>

        <section className={styles.work} aria-labelledby="fiction">
          <h2 id="fiction">{copy.navigation.fiction}</h2>
          <ul className={styles.projectGallery}>
            {fictionWorks.map((work) => (
              <li key={work.slug}>{renderProject(work)}</li>
            ))}
          </ul>
        </section>

        <section className={styles.work} id="screen-credits" aria-labelledby="film-tv">
          <h2 id="film-tv">{copy.navigation['film-tv']}</h2>
          {renderProject(featuredWork)}
          <section className={styles.screenCredits} aria-labelledby={screenCreditsAnchor}>
            <h3 id={screenCreditsAnchor}>{copy.screenCreditsTitle}</h3>
            <ul className={styles.creditList}>
              {screenCredits.map((credit) => (
                <li key={credit.title.en}>
                  <h4 className={styles.creditTitle}>{credit.title[locale]}</h4>
                  <p className={styles.credit}>{credit.credit[locale]}</p>
                  <p className={styles.summary}>{credit.description[locale]}</p>
                </li>
              ))}
            </ul>
          </section>
          <div className={styles.sectionActions}>
            <a className="action-link" href={cvFiles.producer} download>
              {copy.producerCv} <span aria-hidden="true">↓</span>
            </a>
            <a className="action-link action-button" href="#games">
              {copy.exploreGames} <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>

        <section id="about" className={styles.about} aria-labelledby="cv">
          <div className={styles.aboutCopy}>
            <h2 id="cv">{copy.navigation.cv}</h2>
            <p>{copy.about}</p>
            <ul className={styles.downloads}>
              {(
                [
                  ['writer', copy.writerCv],
                  ['producer', copy.producerCv],
                ] as const
              ).map(([kind, label]) => (
                <li key={kind}>
                  <a className="action-link" href={cvFiles[kind]} download>
                    {label} <span aria-hidden="true">↓</span>
                  </a>
                  <small>{pdfDetails[locale][kind]}</small>
                </li>
              ))}
            </ul>
            <h3 className={styles.educationHeading}>{copy.educationTitle}</h3>
            <ul className={styles.education}>
              {copy.education.map(({ course, institution, institutionLang }) => (
                <li key={institution}>
                  <span>{course}</span>
                  <span className={styles.credit} lang={institutionLang}>
                    {institution}
                  </span>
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
