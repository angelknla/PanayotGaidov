import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import NotFoundPage from './NotFoundPage';

it('links visitors back to the homepage in their selected language', () => {
  render(<NotFoundPage locale="bg" />);

  expect(screen.getByRole('heading', { name: 'Страницата не е намерена' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Към началната страница' })).toHaveAttribute(
    'href',
    '/bg'
  );
});
