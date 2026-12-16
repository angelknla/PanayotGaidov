import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { AppIcon } from './AppIcon';

it('centers the mark and leaves space around it', () => {
  const { container } = render(<AppIcon size={200} />);
  const icon = container.firstElementChild;

  expect(icon).toHaveStyle({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  });
  expect(screen.getByText('PG')).toHaveStyle({ width: '156px', height: '156px' });
});
