import Icon from './Icon.jsx';

/** The error text of one field. Renders nothing when there is no error. */
export default function FieldError({ id, children }) {
  if (!children) return null;

  return (
    <p id={id} className="flex items-start gap-1.5 text-control text-danger">
      <Icon name="alert" className="mt-px size-4.5" />
      {children}
    </p>
  );
}
