import { useTranslation } from 'react-i18next';
import FormField from '../../components/ui/FormField.jsx';
import { useForm } from '../../hooks/useForm.js';
import { submitInquiry } from '../../lib/api/inquiries.js';
import { isFilled } from '../../lib/validation.js';
import ContactFields from './ContactFields.jsx';
import FormFrame from './FormFrame.jsx';
import { CONTACT_RULES, CONTACT_VALUES } from './rules.js';

const INITIAL_VALUES = {
  ...CONTACT_VALUES,
  inquiryType: '',
  source: '',
  message: '',
  terms: false,
};
const RULES = { ...CONTACT_RULES, message: isFilled, terms: isFilled };
const INQUIRY_TYPES = ['buying', 'selling', 'management', 'investment', 'other'];
const SOURCES = ['search', 'social', 'friend', 'ad', 'other'];

/**
 * A general message. The type and the source are optional.
 * @param {{ labelledBy: string }} props the id of the form's heading
 */
export default function ContactForm({ labelledBy }) {
  const { t } = useTranslation();
  const form = useForm({
    initialValues: INITIAL_VALUES,
    rules: RULES,
    onSubmit: (values) => submitInquiry({ ...values, kind: 'contact' }),
  });

  const select = (name, values, labels) => ({
    as: 'select',
    label: t(`forms.labels.${name}`),
    placeholder: t(`forms.placeholders.${name}`),
    options: values.map((value) => ({ value, label: t(`${labels}.${value}`) })),
    ...form.field(name),
  });

  return (
    <FormFrame
      form={form}
      labelledBy={labelledBy}
      className="md:grid-cols-2 lg:grid-cols-3 lg:gap-x-7.5 xl:p-20 2xl:gap-12.5 2xl:p-25"
    >
      <ContactFields form={form} />
      <FormField {...select('inquiryType', INQUIRY_TYPES, 'forms.inquiryTypes')} />
      <FormField {...select('source', SOURCES, 'forms.sources')} />
    </FormFrame>
  );
}
