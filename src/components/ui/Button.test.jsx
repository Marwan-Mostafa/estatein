import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { expect, test, vi } from 'vitest';
import Button from './Button.jsx';

test('is a plain button by default, so it never submits a form by accident', () => {
  render(<Button>Save</Button>);
  expect(screen.getByRole('button', { name: 'Save' })).toHaveAttribute('type', 'button');
});

test('is a link when it has a destination', () => {
  render(<Button to="/en/properties">Browse</Button>, { wrapper: MemoryRouter });
  expect(screen.getByRole('link', { name: 'Browse' })).toHaveAttribute('href', '/en/properties');
});

test('ignores clicks and does not submit while loading, but keeps focus', async () => {
  const user = userEvent.setup();
  const onClick = vi.fn();
  const onSubmit = vi.fn((event) => event.preventDefault());
  render(
    <form onSubmit={onSubmit}>
      <Button type="submit" loading onClick={onClick}>
        Send
      </Button>
    </form>,
  );

  const button = screen.getByRole('button', { name: 'Send' });
  await user.click(button);

  expect(onClick).not.toHaveBeenCalled();
  expect(onSubmit).not.toHaveBeenCalled();
  expect(button).toHaveFocus();
  expect(button).toHaveAttribute('aria-busy', 'true');
});
