import WorkPage from '@components/WorkPage/WorkPage';
import { defaultLocale, isLocale } from '@data/locales';
import { siteCopy } from '@data/site';
import { findWork, works } from '@data/works';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

type WorkParams = { params: Promise<{ locale: string; slug: string }> };

export const generateStaticParams = () => works.map(({ slug }) => ({ slug }));

const getWork = async ({ params }: WorkParams) => {
  const { locale, slug } = await params;
  return { locale, work: findWork(slug) };
};

export const generateMetadata = async (props: WorkParams): Promise<Metadata> => {
  const { work, locale } = await getWork(props);
  if (!isLocale(locale) || !work) {
    return { title: siteCopy[isLocale(locale) ? locale : defaultLocale].notFoundTitle };
  }
  return { title: work.title[locale], description: work.copy[locale].summary };
};

const WorkRoute = async (props: WorkParams) => {
  const { work, locale } = await getWork(props);
  if (!isLocale(locale) || !work) notFound();
  return <WorkPage locale={locale} work={work} />;
};

export default WorkRoute;
