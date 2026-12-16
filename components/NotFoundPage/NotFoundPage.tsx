import { homeHref, type Locale } from '@data/locales';
import { siteCopy } from '@data/site';
import Link from 'next/link';

const NotFoundPage = ({ locale }: { locale: Locale }) => {
  const copy = siteCopy[locale];

  return (
    <section className="status-page">
      <h1>{copy.notFoundTitle}</h1>
      <p>{copy.notFoundMessage}</p>
      <Link href={homeHref(locale)} className="action-link" prefetch={false}>
        {copy.goHome}
      </Link>
    </section>
  );
};

export default NotFoundPage;
