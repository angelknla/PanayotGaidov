import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import HeaderNavigation from './HeaderNavigation';

vi.mock('@components/LanguageSwitcher/LanguageSwitcher', () => ({ default: () => null }));

it('closes the mobile menu with Escape and restores focus to its toggle', async () => {
  const user = userEvent.setup();
  render(
    <HeaderNavigation
      locale="en"
      menuLabel="Menu"
      cvLabel="Download CV"
      languageLabel="Language"
      links={[{ href: '/en#work', label: 'Work' }]}
      downloads={[]}
    />
  );
  const toggle = screen.getByRole('button', { name: 'Menu' });

  await user.click(toggle);
  expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await user.tab();
  expect(screen.getByRole('link', { name: 'Work' })).toHaveFocus();

  await user.keyboard('{Escape}');
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  expect(toggle).toHaveFocus();
});
