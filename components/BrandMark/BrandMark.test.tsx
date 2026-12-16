import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import BrandMark from './BrandMark';

it('renders a decorative monogram at the supplied size', () => {
  render(<BrandMark size={42} />);
  const monogram = screen.getByText('PG');

  expect(monogram).toHaveAttribute('aria-hidden', 'true');
  expect(monogram).toHaveStyle({ width: '42px', height: '42px' });
});
