import HomePage from '@components/HomePage/HomePage';
import { isLocale } from '@data/locales';
import { notFound } from 'next/navigation';

const HomeRoute = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return <HomePage locale={locale} />;
};

export default HomeRoute;
