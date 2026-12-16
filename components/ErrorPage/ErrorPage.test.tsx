import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import ErrorPage from './ErrorPage';

it('lets the visitor retry after an error', () => {
  const reset = vi.fn();
  render(<ErrorPage locale="en" reset={reset} />);

  expect(screen.getByRole('heading', { name: 'Something went wrong' })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
  expect(reset).toHaveBeenCalledTimes(1);
});
