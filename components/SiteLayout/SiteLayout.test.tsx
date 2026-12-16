import { renderToStaticMarkup } from 'react-dom/server.node';
import { expect, it, vi } from 'vitest';
import SiteLayout from './SiteLayout';

vi.mock('@components/Header/Header', () => ({ default: () => <header /> }));

it('sets the document language, skip link, and contact footer around the page content', () => {
  const markup = renderToStaticMarkup(<SiteLayout locale="bg">Page content</SiteLayout>);
  const page = new DOMParser().parseFromString(markup, 'text/html');
  const skipLink = page.querySelector('a');
  const main = page.querySelector('main');

  expect(page.documentElement.lang).toBe('bg');
  expect(skipLink?.textContent).toBe('Към основното съдържание');
  expect(skipLink?.getAttribute('href')).toBe('#main');
  expect(main?.id).toBe('main');
  expect(main?.textContent).toBe('Page content');
  expect(main?.nextElementSibling?.id).toBe('contact');
});
