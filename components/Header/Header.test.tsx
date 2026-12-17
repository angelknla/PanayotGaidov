import { render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import Header from './Header';

vi.mock('@components/LanguageSwitcher/LanguageSwitcher', () => ({ default: () => null }));

it('links to the localized sections in portfolio order', () => {
  render(<Header locale="bg" />);

  expect(screen.getByRole('link', { name: 'Панайот Гайдов' })).toHaveAttribute('href', '/bg');
  const links = screen.getAllByRole('link').slice(1);
  expect(links.map((link) => [link.textContent, link.getAttribute('href')])).toEqual([
    ['Игри', '/bg#games'],
    ['Литература', '/bg#fiction'],
    ['Кино и телевизия', '/bg#film-tv'],
    ['Контакт', '#contact'],
    ['Автобиография', '/bg#cv'],
  ]);
});
