export default function Textarea({ label, error, hint, className = '', id, ...props }) {
  const textareaId = id || props.name;

  return (
    <label className={`field ${className}`.trim()} htmlFor={textareaId}>
      {label ? <span className="field__label">{label}</span> : null}
      <textarea id={textareaId} className={`field__input field__textarea ${error ? 'field__input--error' : ''}`} {...props} />
      {hint ? <span className="field__hint">{hint}</span> : null}
      {error ? <span className="field__error">{error}</span> : null}
    </label>
  );
}
