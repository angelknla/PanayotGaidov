import { render, screen, within } from '@testing-library/react';
import { expect, it } from 'vitest';
import SiteFooter from './SiteFooter';

it('renders the localized contact footer with the shared mark and contact links', () => {
  render(<SiteFooter locale="bg" />);

  const footer = screen.getByRole('contentinfo');
  expect(footer).toHaveAttribute('id', 'contact');
  const content = within(footer);
  expect(content.getByRole('heading', { name: 'Контакт' })).toBeInTheDocument();
  const brand = content.getByRole('link', { name: 'Панайот Гайдов' });
  expect(brand).toHaveAttribute('href', '/bg');
  expect(within(brand).getByText('ПГ')).toHaveAttribute('aria-hidden', 'true');
  expect(content.getByRole('link', { name: 'Пиши ми по имейл' })).toHaveAttribute(
    'href',
    'mailto:p.gaidov@gmail.com'
  );
  expect(content.getByRole('link', { name: 'Профил в Линкдин' })).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/panayotgaidov/'
  );
});
