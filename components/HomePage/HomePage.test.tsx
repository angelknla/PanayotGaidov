import { render, screen, within } from '@testing-library/react';
import { expect, it } from 'vitest';
import HomePage from './HomePage';

it('places screen credits before the four selected projects in the current locale', () => {
  render(<HomePage locale="bg" />);

  expect(screen.getByRole('heading', { level: 1, name: 'Панайот Гайдов' })).toBeInTheDocument();
  expect(
    screen
      .getAllByRole('heading', { level: 2 })
      .slice(0, 2)
      .map((heading) => heading.textContent)
  ).toEqual(['Кино и телевизия', 'Избрани проекти']);
  const credits = within(screen.getByRole('region', { name: 'Кино и телевизия' }));
  expect(credits.getByRole('heading', { name: 'The Comforting Hero' })).toBeInTheDocument();
  expect(credits.getByRole('heading', { name: 'Airport' })).toBeInTheDocument();
  const work = within(screen.getByRole('region', { name: 'Избрани проекти' }));
  expect(work.getByText('България · 2022 г. · 5 мин 32 сек')).toBeInTheDocument();
  expect(work.getByRole('link', { name: 'Повече за филма' })).toHaveAttribute(
    'href',
    '/bg/work/you-have-your-mothers-eyes'
  );
  const gamesAndFiction = within(work.getByRole('region', { name: 'Игри и литература' }));
  expect(gamesAndFiction.getAllByRole('link').map((link) => link.getAttribute('href'))).toEqual([
    '/bg/work/the-making-of-a-voyvoda',
    '/bg/work/the-great-nefarious-revision',
    '/bg/work/some-of-these-myths-are-true',
  ]);
  const about = within(screen.getByRole('region', { name: 'За мен' }));
  expect(about.getAllByRole('img')).toHaveLength(2);
});
