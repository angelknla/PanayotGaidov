import { featuredWork, findWork } from '@data/works';
import { render, screen, within } from '@testing-library/react';
import { expect, it } from 'vitest';
import WorkPage from './WorkPage';

it('presents the film synopsis, localized cast credits and screening links', () => {
  render(<WorkPage locale="bg" work={featuredWork} />);

  expect(screen.getByRole('link', { name: 'Гледай във Vimeo' })).toHaveAttribute(
    'href',
    'https://vimeo.com/951938317'
  );
  expect(screen.getByRole('link', { name: 'Към избраните проекти' })).toHaveAttribute(
    'href',
    '/bg#work'
  );
  expect(screen.getByText('5 мин 32 сек')).toBeInTheDocument();
  const credits = within(screen.getByRole('region', { name: 'Актьорски състав и прожекции' }));
  expect(credits.getByText('Ана Петкова')).toBeInTheDocument();
  expect(credits.getByText('Гергана Димитрова')).toBeInTheDocument();
  expect(
    credits.getByRole('heading', { name: 'Българска награда за танц на екран' })
  ).toBeInTheDocument();
  expect(credits.getByRole('heading', { name: 'Prix Lumière' })).toBeInTheDocument();
  expect(credits.getByText('Cinédanse Caraquet · 2023 г.')).toBeInTheDocument();
  expect(credits.getByRole('link', { name: 'FilmFreeway' })).toHaveAttribute(
    'href',
    'https://filmfreeway.com/YouHaveYourMothersEyes'
  );
  expect(
    credits.getByRole('img', {
      name: 'Плакат на филма с близък план на женско лице и изцапани пръсти.',
    })
  ).toHaveAttribute('loading', 'lazy');
  expect(
    credits.getByRole('img', { name: 'Бота с ток до тъмно разлято петно на пода.' })
  ).toHaveAttribute('loading', 'lazy');
});

it('shows both original English sections of the fiction excerpt with a Bulgarian label', () => {
  const fiction = findWork('some-of-these-myths-are-true');
  if (!fiction) throw new Error('Missing fiction sample');
  render(<WorkPage locale="bg" work={fiction} />);

  expect(screen.getByText('Оригинален текст на английски')).toBeInTheDocument();
  const firstHeading = screen.getByRole('heading', { name: 'The Myth of Earth' });
  expect(firstHeading.closest('[lang]')).toHaveAttribute('lang', 'en');
  expect(screen.getByRole('heading', { name: 'The Myth of the Many Eyes' })).toBeInTheDocument();
});
