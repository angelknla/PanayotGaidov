import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import LanguageSwitcher from './LanguageSwitcher';

vi.mock('next/navigation', () => ({
  usePathname: () => '/en/work/the-making-of-a-voyvoda',
  useRouter: () => ({ push: vi.fn() }),
}));

it('offers the same project in English and Bulgarian only', async () => {
  const user = userEvent.setup();
  render(<LanguageSwitcher locale="en" label="Language" onChoose={vi.fn()} />);

  await user.click(screen.getByRole('button', { name: 'Language (English)' }));
  expect(screen.getAllByRole('link')).toHaveLength(2);
  expect(screen.getByRole('link', { name: 'English' })).toHaveAttribute('aria-current', 'true');
  expect(screen.getByRole('link', { name: 'Български' })).toHaveAttribute(
    'href',
    '/bg/work/the-making-of-a-voyvoda'
  );
});

it('labels English in Bulgarian when the page is Bulgarian', async () => {
  const user = userEvent.setup();
  render(<LanguageSwitcher locale="bg" label="Език" onChoose={vi.fn()} />);

  await user.click(screen.getByRole('button', { name: 'Език (Български)' }));
  const english = screen.getByRole('link', { name: 'Английски' });
  expect(english).toHaveAttribute('hrefLang', 'en');
  expect(english).toHaveAttribute('lang', 'bg');
});
