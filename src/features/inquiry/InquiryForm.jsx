import { useTranslation } from 'react-i18next';
import FormField from '../../components/ui/FormField.jsx';
import Icon from '../../components/ui/Icon.jsx';
import { useForm } from '../../hooks/useForm.js';
import { submitInquiry } from '../../lib/api/inquiries.js';
import { isFilled } from '../../lib/validation.js';
import ContactFields from './ContactFields.jsx';
import FormFrame from './FormFrame.jsx';
import { CONTACT_RULES, CONTACT_VALUES } from './rules.js';

const INITIAL_VALUES = { ...CONTACT_VALUES, message: '', terms: false };
const RULES = { ...CONTACT_RULES, message: isFilled, terms: isFilled };

/**
 * A question about one property.
 * @param {{
 *   property: import('../../lib/api/properties.js').Property,
 *   labelledBy: string,
 * }} props `labelledBy` is the id of the form's heading.
 */
export default function InquiryForm({ property, labelledBy }) {
  const { t } = useTranslation();
  const form = useForm({
    initialValues: INITIAL_VALUES,
    rules: RULES,
    onSubmit: (values) => submitInquiry({ ...values, kind: 'property', slug: property.slug }),
  });

  return (
    <FormFrame
      form={form}
      labelledBy={labelledBy}
      className="md:grid-cols-2 lg:gap-x-7.5 xl:p-12.5"
    >
      <ContactFields form={form} />
      <div className="relative md:col-span-full">
        <FormField
          label={t('forms.labels.property')}
          value={`${property.name}${t('common.comma')} ${t(`property.location.${property.location}`)}`}
          readOnly
        />
        <Icon
          name="map-pin"
          className="pointer-events-none absolute inset-e-5 bottom-[calc(var(--field-height)/2)] size-5 translate-y-1/2"
        />
      </div>
    </FormFrame>
  );
}
