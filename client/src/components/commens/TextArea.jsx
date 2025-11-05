const Textarea = ({ label, name, placeholder, rows = 4, error, required, register }) => {
  return (
    <div className="form-field">
      <label className="form-label">
        {label} {required && <span className="required">*</span>}
      </label>
      <textarea
        {...(register ? register(name, { required }) : {})}
        name={name}
        placeholder={placeholder}
        rows={rows}
        className={`form-textarea ${error ? 'error' : ''}`}
      />
      {error && <span className="error-message">{error}</span>}
    </div>
  );
};
export default Textarea;