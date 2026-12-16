import { errorCopy } from '@data/errors';
import type { Locale } from '@data/locales';

const ErrorPage = ({ locale, reset }: { locale: Locale; reset: () => void }) => {
  const copy = errorCopy[locale];

  return (
    <section className="status-page">
      <h1>{copy.title}</h1>
      <p>{copy.message}</p>
      <button type="button" className="action-link" onClick={reset}>
        {copy.retry}
      </button>
    </section>
  );
};

export default ErrorPage;
