import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import Header from './Header';

vi.mock('@components/LanguageSwitcher/LanguageSwitcher', () => ({ default: () => null }));

it('links to localized sections and offers both original CVs', async () => {
  const user = userEvent.setup();
  render(<Header locale="bg" />);

  expect(screen.getByRole('link', { name: 'Панайот Гайдов' })).toHaveAttribute('href', '/bg');
  expect(screen.getByRole('link', { name: 'Проекти' })).toHaveAttribute('href', '/bg#work');
  expect(screen.getByRole('link', { name: 'Контакт' })).toHaveAttribute('href', '#contact');

  await user.click(screen.getByRole('button', { name: 'Изтегли автобиография' }));

  const writer = screen.getByRole('link', { name: /Творческа автобиография/ });
  const full = screen.getByRole('link', { name: /Пълна автобиография/ });
  expect(writer).toHaveAttribute('href', '/cv/Panayot-Gaidov-Writer-CV.pdf');
  expect(full).toHaveAttribute('href', '/cv/Panayot-Gaidov-CV.pdf');
  expect(writer).toHaveAttribute('download');
  expect(full).toHaveAttribute('download');
});
