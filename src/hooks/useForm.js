import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';

/**
 * State, validation and sending for a form.
 *
 * Errors appear on submit, and each one goes away when its field changes.
 * A failed submit moves focus to the first wrong field.
 * A form that is already sending cannot be sent again.
 *
 * @template {Record<string, string | boolean>} Values
 * @param {{
 *   initialValues: Values,
 *   rules: Partial<Record<keyof Values, (value: any) => boolean>>,
 *   onSubmit: (values: Values) => Promise<void>,
 * }} options `rules` say when a field is valid. Fields without a rule are optional.
 */
export function useForm({ initialValues, rules, onSubmit }) {
  const formRef = useRef(null);
  // State updates too late to stop a second submit in the same moment.
  const isSendingRef = useRef(false);
  const [values, setValues] = useState(initialValues);
  const [invalid, setInvalid] = useState([]);
  /** @type {['idle' | 'sending' | 'failed' | 'sent', Function]} */
  const [status, setStatus] = useState('idle');

  function setValue(name, value) {
    setValues((current) => ({ ...current, [name]: value }));
    setInvalid((current) => current.filter((field) => field !== name));
    if (!isSendingRef.current) setStatus('idle');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSendingRef.current) return;

    const nextInvalid = Object.keys(rules).filter((name) => !rules[name](values[name]));
    setInvalid(nextInvalid);
    if (nextInvalid.length > 0) {
      const wrongFields = [...formRef.current.elements].filter(({ name }) =>
        nextInvalid.includes(name),
      );
      wrongFields[0]?.focus();
      return;
    }

    isSendingRef.current = true;
    setStatus('sending');
    try {
      await onSubmit(values);
      setStatus('sent');
    } catch {
      setStatus('failed');
    } finally {
      isSendingRef.current = false;
    }
  }

  /** Shows the empty form again, with the focus on its first field. */
  function reset() {
    flushSync(() => {
      setValues(initialValues);
      setInvalid([]);
      setStatus('idle');
    });
    formRef.current?.elements[0]?.focus();
  }

  return {
    values,
    status,
    setValue,
    reset,
    isInvalid: (name) => invalid.includes(name),
    /** Props for a text input, select or textarea. */
    field: (name) => ({
      name,
      value: values[name],
      onChange: (event) => setValue(name, event.target.value),
      required: name in rules,
    }),
    formProps: { ref: formRef, noValidate: true, onSubmit: handleSubmit },
  };
}
