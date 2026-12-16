import ProjectImage from '@components/ProjectImage/ProjectImage';
import { homeHref, type Locale } from '@data/locales';
import { siteCopy } from '@data/site';
import type { Work } from '@data/works';
import type { SampleRun } from '@data/writing';
import Link from 'next/link';
import styles from './WorkPage.module.css';

const filmStillSizes =
  '(min-width: 79rem) 36rem, (min-width: 52rem) 46vw, min(92vw, 100vw - 2.5rem)';

const renderRun = ({ text, style }: SampleRun, index: number) => {
  if (style === 'em') return <em key={index}>{text}</em>;
  if (style === 'sup') return <sup key={index}>{text}</sup>;
  return text;
};

const WorkPage = ({ locale, work }: { locale: Locale; work: Work }) => {
  const site = siteCopy[locale];
  const copy = work.copy[locale];
  const film = work.artwork && work.filmDetails;
  const facts = work.artwork && (
    <ul className={styles.facts}>
      {work.facts[locale].map((fact) => (
        <li key={fact}>{fact}</li>
      ))}
    </ul>
  );
  const artwork = work.artwork && (
    <ProjectImage
      {...work.artwork}
      className={film ? styles.filmStill : undefined}
      alt={work.artwork.alt[locale]}
      sizes={film ? filmStillSizes : '(max-width: 1120px) 93vw, 64rem'}
      priority
    />
  );

  return (
    <article className={film ? `${styles.page} ${styles.filmPage}` : styles.page}>
      <div>
        <Link className={styles.back} href={`${homeHref(locale)}#work`} prefetch={false}>
          <span aria-hidden="true">←</span> {site.backToWork}
        </Link>
      </div>
      <header className={styles.intro}>
        <p className={styles.kind}>{copy.type}</p>
        <h1 lang="en">{work.title}</h1>
        <p className={styles.role}>{copy.role}</p>
        {film && facts}
        <p className={styles.description}>{copy.description}</p>
        {work.action && (
          <a href={work.action.href} className={`action-link ${styles.action}`}>
            {work.action.label[locale]} <span aria-hidden="true">↗</span>
          </a>
        )}
      </header>

      {!film && artwork && (
        <figure className={styles.media}>
          {artwork}
          <figcaption>{facts}</figcaption>
        </figure>
      )}

      {film && (
        <section className={styles.filmDetails} aria-labelledby="film-details-title">
          <h2 id="film-details-title">{film.heading[locale]}</h2>
          <div className={styles.filmGallery}>
            <div className={styles.filmRow}>
              <div className={styles.castPanel}>
                <h3 className={styles.filmLabel}>{film.castHeading[locale]}</h3>
                <dl className={styles.cast}>
                  {film.cast.map(({ character, name }) => (
                    <div key={name.en}>
                      <dt>{name[locale]}</dt>
                      <dd>{character[locale]}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <figure className={styles.filmFrame}>{artwork}</figure>
            </div>
            <div className={styles.filmRow}>
              <figure className={styles.filmPoster}>
                <ProjectImage
                  {...film.poster}
                  alt={film.poster.alt[locale]}
                  sizes="(min-width: 64rem) 13.25rem, (min-width: 52rem) 22vw, clamp(8rem, 42vw, 13.25rem)"
                />
              </figure>
              <div className={styles.awardPanel}>
                <p className={styles.filmLabel}>{film.award.label[locale]}</p>
                <h3 className={styles.recognitionTitle}>{film.award.title[locale]}</h3>
              </div>
            </div>
            <div className={styles.filmRow}>
              <div className={styles.screeningsPanel}>
                <p className={styles.filmLabel}>{film.screening.label[locale]}</p>
                <h3 className={styles.recognitionTitle} lang="fr">
                  {film.screening.title[locale]}
                </h3>
                <p className={styles.recognitionContext}>{film.screening.context[locale]}</p>
                <ul className={styles.filmLinks}>
                  {film.links.map(({ href, label }) => (
                    <li key={href}>
                      <a href={href}>
                        {label[locale]} <span aria-hidden="true">↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <figure className={`${styles.filmFrame} ${styles.screeningFrame}`}>
                <ProjectImage
                  {...film.screeningStill}
                  className={styles.filmStill}
                  alt={film.screeningStill.alt[locale]}
                  sizes={filmStillSizes}
                />
              </figure>
            </div>
          </div>
        </section>
      )}

      {work.sample && (
        <div className={styles.reading}>
          <p className={styles.sampleLabel}>{site.originalLanguage}</p>
          <div className={styles.sample} lang="en">
            {work.sample.map(({ kind, runs }, index) =>
              kind === 'heading' ? (
                <h2 key={index}>{runs.map(renderRun)}</h2>
              ) : (
                <p key={index}>{runs.map(renderRun)}</p>
              )
            )}
          </div>
        </div>
      )}
    </article>
  );
};

export default WorkPage;
