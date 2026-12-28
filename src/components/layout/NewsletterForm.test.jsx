import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, expect, test, vi } from 'vitest';
import en from '../../i18n/en.json';
import '../../i18n/index.js';
import { subscribeToNewsletter } from '../../lib/api/newsletter.js';
import NewsletterForm from './NewsletterForm.jsx';

vi.mock('../../lib/api/newsletter.js', () => ({ subscribeToNewsletter: vi.fn() }));

const copy = en.layout.newsletter;
const field = () => screen.getByLabelText(copy.label);
const submit = () => screen.getByRole('button', { name: copy.submit });

beforeEach(() => {
  vi.mocked(subscribeToNewsletter).mockReset();
});

test('rejects a wrong email, explains why, and returns to the field', async () => {
  const user = userEvent.setup();
  render(<NewsletterForm />);
  await user.type(field(), 'sara@');
  await user.click(submit());
  expect(field()).toBeInvalid();
  expect(field()).toHaveAccessibleDescription(copy.invalid);
  expect(field()).toHaveFocus();
  expect(subscribeToNewsletter).not.toHaveBeenCalled();
});

test('sends once, even when submitted twice, then confirms', async () => {
  const user = userEvent.setup();
  let finish;
  vi.mocked(subscribeToNewsletter).mockReturnValue(
    new Promise((resolve) => {
      finish = resolve;
    }),
  );
  render(<NewsletterForm />);
  await user.type(field(), ' sara@example.com ');
  await user.click(submit());
  await user.click(submit());
  expect(submit()).toHaveAttribute('aria-busy', 'true');
  finish();
  expect(await screen.findByText(copy.success)).toBeInTheDocument();
  expect(subscribeToNewsletter).toHaveBeenCalledExactlyOnceWith('sara@example.com');
  expect(field()).toHaveValue('');
});

test('keeps the email when the request fails', async () => {
  const user = userEvent.setup();
  vi.mocked(subscribeToNewsletter).mockRejectedValue(new Error('offline'));
  render(<NewsletterForm />);
  await user.type(field(), 'sara@example.com');
  await user.click(submit());
  expect(await screen.findByText(copy.failed)).toBeInTheDocument();
  expect(field()).toHaveValue('sara@example.com');
});
