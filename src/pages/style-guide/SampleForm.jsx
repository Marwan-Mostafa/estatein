import { useTranslation } from 'react-i18next';
import Button from '../../components/ui/Button.jsx';
import Checkbox from '../../components/ui/Checkbox.jsx';
import FormField from '../../components/ui/FormField.jsx';
import RadioGroup from '../../components/ui/RadioGroup.jsx';
import { useForm } from '../../hooks/useForm.js';
import { isEmail, isFilled } from '../../lib/validation.js';

const EMPTY = { name: '', email: '', type: '', contact: '', message: '', terms: false };
const RULES = {
  name: isFilled,
  email: isEmail,
  type: isFilled,
  contact: isFilled,
  message: isFilled,
  terms: isFilled,
};

/** Shows the field components and their error state. Nothing is sent. */
export default function SampleForm() {
  const { t } = useTranslation();
  const form = useForm({ initialValues: EMPTY, rules: RULES, onSubmit: async () => {} });

  const text = (key) => t(`styleGuide.form.${key}`);
  const errorOf = (field) => (form.isInvalid(field) ? text(`errors.${field}`) : undefined);
  const bind = (field) => ({ ...form.field(field), error: errorOf(field) });

  return (
    <form
      {...form.formProps}
      aria-labelledby="form"
      className="flex flex-col gap-7.5 rounded-card border border-line p-5 lg:p-12.5"
    >
      <p className="text-content-muted">{text('description')}</p>

      <div className="grid gap-x-grid gap-y-7.5 md:grid-cols-2 lg:grid-cols-3">
        <FormField
          label={text('name')}
          placeholder={text('namePlaceholder')}
          autoComplete="given-name"
          {...bind('name')}
        />
        <FormField
          label={text('email')}
          placeholder={text('emailPlaceholder')}
          hint={text('emailHint')}
          type="email"
          autoComplete="email"
          {...bind('email')}
        />
        <FormField
          as="select"
          label={text('type')}
          placeholder={text('typePlaceholder')}
          options={['villa', 'apartment', 'townhouse'].map((value) => ({
            value,
            label: text(value),
          }))}
          {...bind('type')}
        />
      </div>

      <RadioGroup
        legend={text('contact')}
        name="contact"
        value={form.values.contact}
        onChange={(value) => form.setValue('contact', value)}
        error={errorOf('contact')}
        required
        options={[
          { value: 'phone', label: text('phone'), icon: 'phone' },
          { value: 'email', label: text('email'), icon: 'mail' },
        ]}
      />

      <FormField
        as="textarea"
        label={text('message')}
        placeholder={text('messagePlaceholder')}
        {...bind('message')}
      />

      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <Checkbox
          name="terms"
          checked={form.values.terms}
          onChange={(event) => form.setValue('terms', event.target.checked)}
          error={errorOf('terms')}
          required
        >
          {text('terms')}
        </Checkbox>
        <Button type="submit" variant="primary">
          {text('submit')}
        </Button>
      </div>

      <p role="status" className="empty:hidden">
        {form.status === 'sent' && text('success')}
      </p>
    </form>
  );
}
