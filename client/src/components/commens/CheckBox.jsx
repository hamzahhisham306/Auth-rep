const Checkbox = ({ label, name, error, register }) => {
  return (
    <div className="form-field-inline">
      <div className="checkbox-wrapper">
        <input type="checkbox" name={name} id={name} className="form-checkbox" 
         {...(register ? register(name) : {})}
        />
        <label htmlFor={name} className="checkbox-label">
          {label}
        </label>
      </div>
      {error && <span className="error-message">{error}</span>}
    </div>
  );
};
export default Checkbox;