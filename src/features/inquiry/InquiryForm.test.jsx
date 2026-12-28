import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { beforeEach, expect, test, vi } from 'vitest';
import en from '../../i18n/en.json';
import '../../i18n/index.js';
import { submitInquiry } from '../../lib/api/inquiries.js';
import InquiryForm from './InquiryForm.jsx';

vi.mock('../../lib/api/inquiries.js', () => ({ submitInquiry: vi.fn() }));

const { labels, errors, submit, failed } = en.forms;
const property = { slug: 'test-villa', name: 'Test Villa', location: 'malibu' };
const field = (name) => screen.getByRole('textbox', { name: labels[name] });
const send = () => screen.getByRole('button', { name: submit });

async function fillIn(user) {
  await user.type(field('firstName'), 'Sara');
  await user.type(field('lastName'), 'Ali');
  await user.type(field('email'), 'sara@example.com');
  await user.type(field('phone'), '+20 100 000 0000');
  await user.type(field('message'), 'Is it available?');
  await user.click(screen.getByRole('checkbox'));
}

beforeEach(() => {
  vi.mocked(submitInquiry).mockReset();
  render(<InquiryForm property={property} labelledBy="title" />, { wrapper: MemoryRouter });
});

test('explains every wrong field and focuses the first', async () => {
  const user = userEvent.setup();
  await user.click(send());
  for (const name of ['firstName', 'lastName', 'email', 'phone', 'message']) {
    expect(field(name)).toHaveAccessibleDescription(errors[name]);
  }
  expect(screen.getByRole('checkbox')).toBeInvalid();
  expect(field('firstName')).toHaveFocus();
  await user.type(field('firstName'), 'S');
  expect(field('firstName')).toBeValid();
  expect(submitInquiry).not.toHaveBeenCalled();
});

test('sends once with the property, then thanks the visitor', async () => {
  const user = userEvent.setup();
  let finish;
  vi.mocked(submitInquiry).mockReturnValue(
    new Promise((resolve) => {
      finish = resolve;
    }),
  );
  await fillIn(user);
  await user.dblClick(send());
  await user.type(field('firstName'), '{Enter}');
  expect(send()).toHaveAttribute('aria-busy', 'true');
  finish();
  expect(await screen.findByRole('heading', { name: 'Thank you, Sara' })).toHaveFocus();
  expect(submitInquiry).toHaveBeenCalledTimes(1);
  expect(submitInquiry).toHaveBeenCalledWith(
    expect.objectContaining({ kind: 'property', slug: 'test-villa', firstName: 'Sara' }),
  );
});

test('keeps what was written when sending fails', async () => {
  const user = userEvent.setup();
  vi.mocked(submitInquiry).mockRejectedValue(new Error('offline'));
  await fillIn(user);
  await user.click(send());
  expect(await screen.findByText(failed)).toBeInTheDocument();
  expect(field('message')).toHaveValue('Is it available?');
});
