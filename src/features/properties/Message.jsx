/** Says why there are no properties to show. `children` are the buttons below the text. */
export default function Message({ title, text, children, ...rest }) {
  return (
    <div
      className="flex flex-col items-center gap-5 rounded-card border border-line px-5 py-15 text-center"
      {...rest}
    >
      <div className="flex flex-col gap-1.5">
        <h3 className="text-card-title font-semibold">{title}</h3>
        <p className="text-content-muted">{text}</p>
      </div>
      {children}
    </div>
  );
}
