import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import PortraitHero from './PortraitHero';

it('shows the localized introduction and a responsive lead portrait', () => {
  render(<PortraitHero locale="bg" />);

  expect(screen.getByRole('heading', { name: 'Панайот Гайдов' })).toBeInTheDocument();
  const photo = screen.getByRole('img', { name: /Панайот Гайдов/ });
  const source = photo.closest('picture')?.querySelector('source');

  expect(photo).toHaveAttribute('fetchpriority', 'high');
  expect(source).toHaveAttribute('media', '(max-width: 767px)');
  expect(screen.getByRole('link', { name: 'Разгледай портфолиото' })).toHaveAttribute(
    'href',
    '#games'
  );
  expect(screen.getByRole('link', { name: 'игри' })).toHaveAttribute('href', '#games');
  expect(screen.getByRole('link', { name: 'художествена литература' })).toHaveAttribute(
    'href',
    '#fiction'
  );
  expect(screen.getByRole('link', { name: 'кино и телевизия' })).toHaveAttribute(
    'href',
    '#film-tv'
  );
});

it('preserves the exact English intro while linking its three fields', () => {
  render(<PortraitHero locale="en" />);

  expect(screen.getByText('Writer & Narrative Designer | Screenwriter')).toBeInTheDocument();
  const games = screen.getByRole('link', { name: 'games' });
  expect(games.closest('p')).toHaveTextContent(
    'I write character-driven stories for games, fiction, and film & television.'
  );
  expect(games).toHaveAttribute('href', '#games');
  expect(screen.getByRole('link', { name: 'fiction' })).toHaveAttribute('href', '#fiction');
  expect(screen.getByRole('link', { name: 'film & television' })).toHaveAttribute(
    'href',
    '#film-tv'
  );
  expect(screen.getByRole('link', { name: 'Explore portfolio' })).toHaveAttribute('href', '#games');
});
