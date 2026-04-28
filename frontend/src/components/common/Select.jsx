export default function Select({ label, error, hint, className = '', id, children, ...props }) {
  const selectId = id || props.name;

  return (
    <label className={`field ${className}`.trim()} htmlFor={selectId}>
      {label ? <span className="field__label">{label}</span> : null}
      <select id={selectId} className={`field__input ${error ? 'field__input--error' : ''}`} {...props}>
        {children}
      </select>
      {hint ? <span className="field__hint">{hint}</span> : null}
      {error ? <span className="field__error">{error}</span> : null}
    </label>
  );
}
