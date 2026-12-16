'use client';

import ErrorPage from '@components/ErrorPage/ErrorPage';
import { defaultLocale, isLocale } from '@data/locales';
import { useParams } from 'next/navigation';

const ErrorRoute = ({ reset }: { reset: () => void }) => {
  const { locale } = useParams();
  return <ErrorPage locale={isLocale(locale) ? locale : defaultLocale} reset={reset} />;
};

export default ErrorRoute;
