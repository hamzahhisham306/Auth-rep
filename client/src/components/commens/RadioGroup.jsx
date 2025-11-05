const RadioGroup = ({ label, name, options, error, required, register }) => {
  return (
    <div className="form-field">
      <label className="form-label">
        {label} {required && <span className="required">*</span>}
      </label>
      <div className="radio-group">
        {options.map((option) => (
          <div key={option.value} className="radio-wrapper">
            <input
              type="radio"
              name={name}
              id={`${name}-${option.value}`}
              value={option.value}
              className="form-radio"
              {...(register ? register(name, { required }) : {})}
            />
            <label htmlFor={`${name}-${option.value}`} className="radio-label">
              {option.label}
            </label>
          </div>
        ))}
      </div>
      {error && <span className="error-message">{error}</span>}
    </div>
  );
};
export default RadioGroup;