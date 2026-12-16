import NotFoundPage from '@components/NotFoundPage/NotFoundPage';
import { defaultLocale, isLocale } from '@data/locales';
import { locale as rootLocale } from 'next/root-params';

const NotFoundRoute = async () => {
  const locale = await rootLocale();
  return <NotFoundPage locale={isLocale(locale) ? locale : defaultLocale} />;
};

export default NotFoundRoute;
