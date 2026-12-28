import { useTranslation } from 'react-i18next';
import FormField from '../../components/ui/FormField.jsx';

const FIELDS = [
  { name: 'firstName', autoComplete: 'given-name' },
  { name: 'lastName', autoComplete: 'family-name' },
  { name: 'email', type: 'email', autoComplete: 'email' },
  { name: 'phone', type: 'tel', autoComplete: 'tel' },
];

/**
 * The name, email and phone fields.
 * @param {{ form: ReturnType<typeof import("../../hooks/useForm.js").useForm> }} props
 */
export default function ContactFields({ form }) {
  const { t } = useTranslation();

  return FIELDS.map(({ name, ...input }) => (
    <FormField
      key={name}
      label={t(`forms.labels.${name}`)}
      placeholder={t(`forms.placeholders.${name}`)}
      error={form.isInvalid(name) ? t(`forms.errors.${name}`) : undefined}
      {...input}
      {...form.field(name)}
    />
  ));
}
