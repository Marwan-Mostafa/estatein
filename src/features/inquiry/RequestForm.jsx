import { useTranslation } from 'react-i18next';
import FormField from '../../components/ui/FormField.jsx';
import RadioGroup from '../../components/ui/RadioGroup.jsx';
import { useForm } from '../../hooks/useForm.js';
import { submitInquiry } from '../../lib/api/inquiries.js';
import { isFilled } from '../../lib/validation.js';
import { FILTER_OPTIONS } from '../properties/filters.js';
import ContactFields from './ContactFields.jsx';
import FormFrame from './FormFrame.jsx';
import { CONTACT_RULES, CONTACT_VALUES } from './rules.js';

const INITIAL_VALUES = {
  ...CONTACT_VALUES,
  location: '',
  type: '',
  bathrooms: '',
  bedrooms: '',
  budget: '',
  contactMethod: '',
  message: '',
  terms: false,
};
const RULES = {
  ...CONTACT_RULES,
  contactMethod: isFilled,
  message: isFilled,
  terms: isFilled,
};
const MAX_ROOMS = 5;

/**
 * A request to find a property. What the visitor prefers is optional.
 * @param {{ labelledBy: string }} props the id of the form's heading
 */
export default function RequestForm({ labelledBy }) {
  const { t } = useTranslation();
  const form = useForm({
    initialValues: INITIAL_VALUES,
    rules: RULES,
    onSubmit: (values) => submitInquiry({ ...values, kind: 'request' }),
  });

  const toOptions = (values, labels) =>
    values.map((value) => ({ value, label: t(`${labels}.${value}`) }));
  const rooms = Array.from({ length: MAX_ROOMS }, (_, index) => {
    const count = index + 1;
    return {
      value: String(count),
      label: count === MAX_ROOMS ? t('forms.atLeast', { count }) : String(count),
    };
  });
  const select = (name, options) => ({
    as: 'select',
    label: t(`forms.labels.${name}`),
    placeholder: t(`forms.placeholders.${name}`),
    options,
    ...form.field(name),
  });

  return (
    <FormFrame
      form={form}
      labelledBy={labelledBy}
      className="md:grid-cols-2 xl:grid-cols-4 xl:p-12.5 2xl:gap-12.5 2xl:p-25"
    >
      <ContactFields form={form} />
      <FormField {...select('location', toOptions(FILTER_OPTIONS.location, 'property.location'))} />
      <FormField {...select('type', toOptions(FILTER_OPTIONS.type, 'property.type'))} />
      <FormField {...select('bathrooms', rooms)} />
      <FormField {...select('bedrooms', rooms)} />
      <FormField
        className="md:col-span-2"
        {...select('budget', toOptions(FILTER_OPTIONS.price, 'filters.price'))}
      />
      <RadioGroup
        legend={t('forms.labels.contactMethod')}
        name="contactMethod"
        value={form.values.contactMethod}
        onChange={(value) => form.setValue('contactMethod', value)}
        options={[
          { value: 'phone', label: t('forms.byPhone'), icon: 'phone' },
          { value: 'email', label: t('forms.byEmail'), icon: 'mail' },
        ]}
        error={form.isInvalid('contactMethod') ? t('forms.errors.contactMethod') : undefined}
        required
        className="md:col-span-2"
      />
    </FormFrame>
  );
}
