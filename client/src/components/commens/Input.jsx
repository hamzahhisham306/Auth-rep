const Input = ({ label, type = "text", name, placeholder, error, required, register }) => {
  return (
    <div className="form-field">
      <label className="form-label">
        {label} {required && <span className="required">*</span>}
      </label>
      <input
        type={type}
        {...(register ? register(name, { required }) : {})}
        name={name}
        placeholder={placeholder}
        className={`form-input ${error ? 'error' : ''}`}
      />
      {error && <span className="error-message">{error}</span>}
    </div>
  );
};


export default Input;