import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, vi } from 'vitest';
import Checkbox from './Checkbox.jsx';
import FormField from './FormField.jsx';
import RadioGroup from './RadioGroup.jsx';

test('connects the label, hint and error to the input', () => {
  render(<FormField label="Email" hint="Work email" error="Enter an email." name="email" />);
  const input = screen.getByLabelText('Email');
  expect(input).toBeInvalid();
  expect(input).toHaveAccessibleDescription('Work email Enter an email.');
});

test('has no description or invalid state without a hint or error', () => {
  render(<FormField label="Email" name="email" />);
  const input = screen.getByLabelText('Email');
  expect(input).toBeValid();
  expect(input).not.toHaveAttribute('aria-describedby');
});

test('renders a select with the placeholder as its empty choice', async () => {
  const user = userEvent.setup();
  render(
    <FormField
      as="select"
      label="Type"
      placeholder="Select type"
      options={[{ value: 'villa', label: 'Villa' }]}
    />,
  );
  const select = screen.getByRole('combobox', { name: 'Type' });
  expect(select).toHaveValue('');
  await user.selectOptions(select, 'Villa');
  expect(select).toHaveValue('villa');
});

test('renders a textarea', () => {
  render(<FormField as="textarea" label="Message" />);
  expect(screen.getByLabelText('Message').tagName).toBe('TEXTAREA');
});

test('toggles a checkbox from its label and announces its error', async () => {
  const user = userEvent.setup();
  render(<Checkbox error="Accept the terms.">I agree</Checkbox>);
  const checkbox = screen.getByRole('checkbox', { name: 'I agree' });
  expect(checkbox).toHaveAccessibleDescription('Accept the terms.');
  await user.click(screen.getByText('I agree'));
  expect(checkbox).toBeChecked();
});

test('names a radio group and reports the chosen value', async () => {
  const user = userEvent.setup();
  const onChange = vi.fn();
  render(
    <RadioGroup
      legend="Contact by"
      name="contact"
      value="phone"
      onChange={onChange}
      options={[
        { value: 'phone', label: 'Phone' },
        { value: 'email', label: 'Email' },
      ]}
    />,
  );
  expect(screen.getByRole('group', { name: 'Contact by' })).toBeInTheDocument();
  expect(screen.getByRole('radio', { name: 'Phone' })).toBeChecked();
  await user.click(screen.getByRole('radio', { name: 'Email' }));
  expect(onChange).toHaveBeenCalledWith('email');
});
