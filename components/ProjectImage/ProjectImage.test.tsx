import { renderToStaticMarkup } from 'react-dom/server.node';
import { expect, it } from 'vitest';
import ProjectImage from './ProjectImage';

const image = {
  src: '/film.jpg',
  alt: 'A film still',
  width: 1200,
  height: 675,
  sizes: '90vw',
} as const;

it('preloads the responsive lead image with high priority', () => {
  const html = renderToStaticMarkup(<ProjectImage {...image} priority />);
  const page = new DOMParser().parseFromString(html, 'text/html');
  const hint = page.querySelector('link[rel="preload"][as="image"]');
  const photo = page.querySelector('img');

  expect(hint?.getAttribute('imagesrcset')).toBe(photo?.getAttribute('srcset'));
  expect(hint?.getAttribute('imagesizes')).toBe('90vw');
  expect(photo?.getAttribute('fetchpriority')).toBe('high');
  expect(photo?.getAttribute('height')).toBe('675');
});

it('defers supporting artwork without a preload', () => {
  const html = renderToStaticMarkup(<ProjectImage {...image} />);
  const page = new DOMParser().parseFromString(html, 'text/html');

  expect(page.querySelector('link[rel="preload"]')).toBeNull();
  expect(page.querySelector('img')?.getAttribute('loading')).toBe('lazy');
});

it('gives the mobile crop and desktop image mutually exclusive preload hints', () => {
  const html = renderToStaticMarkup(
    <ProjectImage
      {...image}
      mobile={{ src: '/film-mobile.webp', width: 720, height: 960 }}
      priority
    />
  );
  const page = new DOMParser().parseFromString(html, 'text/html');
  const hints = Array.from(page.querySelectorAll('link[rel="preload"][as="image"]'));
  const source = page.querySelector('picture source');

  expect(hints.map((hint) => hint.getAttribute('media'))).toEqual([
    '(min-width: 768px)',
    '(max-width: 767px)',
  ]);
  expect(hints[1]?.getAttribute('imagesrcset')).toBe(source?.getAttribute('srcset'));
});
