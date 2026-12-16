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
  expect(screen.getByRole('link', { name: 'Към киното и телевизията' })).toHaveAttribute(
    'href',
    '#screen-credits'
  );
});
