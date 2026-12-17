import FilmPreview from '@components/FilmPreview/FilmPreview';
import ProjectImage from '@components/ProjectImage/ProjectImage';
import { homeHref, type Locale, workHref } from '@data/locales';
import { screenCreditsAnchor, siteCopy } from '@data/site';
import { findNextWork, type Work } from '@data/works';
import type { SampleRun } from '@data/writing';
import Link from 'next/link';
import styles from './WorkPage.module.css';

const filmStillSizes =
  '(min-width: 79rem) 36rem, (min-width: 52rem) 46vw, min(92vw, 100vw - 2.5rem)';

const renderRun = ({ text, style, lang }: SampleRun, index: number) => {
  if (style === 'em')
    return (
      <em key={index} lang={lang}>
        {text}
      </em>
    );
  if (style === 'sup')
    return (
      <sup key={index} lang={lang}>
        {text}
      </sup>
    );
  if (lang)
    return (
      <span key={index} lang={lang}>
        {text}
      </span>
    );
  return text;
};

const WorkPage = ({ locale, work }: { locale: Locale; work: Work }) => {
  const site = siteCopy[locale];
  const copy = work.copy[locale];
  const title = work.title[locale];
  const next = findNextWork(work.slug);
  const film = work.artwork && work.filmDetails;
  const isFiction = work.section === 'fiction';
  const backSection = work.section === 'film-tv' ? 'film-tv' : 'games';
  const opening = work.sample && work.opening?.[locale];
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
      <div className={styles.navigation}>
        <Link className={styles.back} href={`${homeHref(locale)}#${backSection}`} prefetch={false}>
          <span aria-hidden="true">←</span>{' '}
          {backSection === 'film-tv' ? site.backToFilm : site.backToGames}
        </Link>
        <Link
          className={`action-link action-button ${styles.nextProject}`}
          href={next ? workHref(locale, next.slug) : `${homeHref(locale)}#${screenCreditsAnchor}`}
          prefetch={false}
        >
          <span>
            {next ? (
              <>
                <small className={styles.nextLabel}>{site.nextProject}</small>{' '}
                <span lang={next.title[locale] === next.title.en ? 'en' : locale}>
                  {next.title[locale]}
                </span>
              </>
            ) : (
              site.screenCreditsTitle
            )}
          </span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>
      <header className={styles.intro}>
        {!opening && <p className={styles.kind}>{copy.type}</p>}
        <h1 lang={title === work.title.en ? 'en' : locale}>{title}</h1>
        {copy.role && <p className={styles.role}>{copy.role}</p>}
        {film && facts}
        {copy.description && <p className={styles.description}>{copy.description}</p>}
        {work.action && (
          <a
            className={`action-link ${styles.action}${work.action.newTab ? ' action-button' : ''}`}
            href={work.action.href}
            target={work.action.newTab ? '_blank' : undefined}
            rel={work.action.newTab ? 'noopener noreferrer' : undefined}
          >
            {work.action.label[locale]} <span aria-hidden="true">↗</span>
          </a>
        )}
      </header>

      {!film && artwork && (
        <figure className={styles.media}>
          <figcaption>{facts}</figcaption>
          {artwork}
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
              <FilmPreview
                className={styles.galleryPreview}
                title={title}
                videoId={film.vimeoId}
                startSeconds={film.previewStartSeconds}
              >
                <figure className={styles.filmFrame} data-preview-still>
                  {artwork}
                </figure>
              </FilmPreview>
            </div>
            <div className={styles.filmRow}>
              <FilmPreview
                className={styles.galleryPreview}
                title={title}
                videoId={film.vimeoId}
                startSeconds={film.posterPreviewStartSeconds}
              >
                <figure className={styles.filmPoster} data-preview-still>
                  <ProjectImage
                    {...film.poster}
                    src={locale === 'bg' ? film.posterBg : film.poster.src}
                    alt={film.poster.alt[locale]}
                    sizes="(min-width: 64rem) 13.25rem, (min-width: 52rem) 22vw, clamp(8rem, 42vw, 13.25rem)"
                  />
                </figure>
              </FilmPreview>
              <div className={styles.awardPanel}>
                <p className={styles.filmLabel}>{film.award.label[locale]}</p>
                <h3 className={styles.recognitionTitle}>{film.award.title[locale]}</h3>
              </div>
            </div>
            <div className={styles.filmRow}>
              <div className={styles.screeningsPanel}>
                <p className={styles.filmLabel}>{film.screening.label[locale]}</p>
                <h3 className={styles.recognitionTitle} lang={locale === 'en' ? 'fr' : undefined}>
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
              <FilmPreview
                className={styles.galleryPreview}
                title={title}
                videoId={film.vimeoId}
                startSeconds={film.screeningPreviewStartSeconds}
              >
                <figure
                  className={`${styles.filmFrame} ${styles.screeningFrame}`}
                  data-preview-still
                >
                  <ProjectImage
                    {...film.screeningStill}
                    className={styles.filmStill}
                    alt={film.screeningStill.alt[locale]}
                    sizes={filmStillSizes}
                  />
                </figure>
              </FilmPreview>
            </div>
          </div>
        </section>
      )}

      {work.sample && (
        <div className={styles.reading}>
          {isFiction && <p className={styles.sampleLabel}>{site.excerpt}</p>}
          {opening && (
            <p className={`${styles.sample} ${styles.opening}`}>{opening.map(renderRun)}</p>
          )}
          <div className={styles.sample} lang={locale}>
            {work.sample[locale].map(({ kind, runs }, index) =>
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
