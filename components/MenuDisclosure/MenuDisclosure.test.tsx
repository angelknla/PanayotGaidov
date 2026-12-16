import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import MenuDisclosure from './MenuDisclosure';

it('opens from the keyboard and dismisses with Escape or an outside press', async () => {
  const user = userEvent.setup();
  render(
    <MenuDisclosure label="Options" trigger="Options">
      {(select) => (
        <button type="button" onClick={select}>
          Option
        </button>
      )}
    </MenuDisclosure>
  );
  const trigger = screen.getByRole('button', { name: 'Options' });

  await user.tab();
  await user.keyboard('{Enter}{Tab}');
  expect(screen.getByRole('button', { name: 'Option' })).toHaveFocus();

  await user.keyboard('{Escape}');
  expect(trigger).toHaveFocus();
  expect(trigger).toHaveAttribute('aria-expanded', 'false');

  await user.click(trigger);
  expect(trigger).toHaveAttribute('aria-expanded', 'true');
  fireEvent.pointerDown(document.body);
  expect(trigger).toHaveAttribute('aria-expanded', 'false');
});
