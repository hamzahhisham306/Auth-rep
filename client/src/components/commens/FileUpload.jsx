import { Upload, X, FileText } from 'lucide-react';
import { useState } from 'react';
import { Controller } from 'react-hook-form';

const FileUpload = ({ label, name, accept, error, required, control }) => {
  const [fileName, setFileName] = useState(null);

  return (
    <div className="form-field">
      <label className="form-label">
        {label} {required && <span className="required">*</span>}
      </label>
      
      <Controller
        name={name}
        control={control}
        render={({ field: { onChange, value, ...field } }) => {
          const handleFileChange = (e) => {
            const files = e.target.files;
            if (files && files.length > 0) {
              setFileName(files[0].name);
              onChange(files);
            }
          };

          const handleRemove = () => {
            setFileName(null);
            onChange(null);
          };

          return (
            <>
              <div className={`file-upload ${error ? 'error' : ''}`}>
                {!fileName ? (
                  <>
                    <input
                      type="file"
                      id={name}
                      accept={accept}
                      onChange={handleFileChange}
                      className="file-input"
                      {...field}
                    />
                    <label htmlFor={name} className="file-label">
                      <Upload size={20} />
                      <span>Choose a file or drag it here</span>
                    </label>
                  </>
                ) : (
                  <div className="file-selected">
                    <div className="file-info">
                      <FileText size={20} />
                      <span className="file-name">{fileName}</span>
                    </div>
                    <div className="file-actions">
                      <label htmlFor={name} className="change-file-btn">
                        Change
                      </label>
                      <button
                        type="button"
                        onClick={handleRemove}
                        className="remove-file-btn"
                        aria-label="Remove file"
                      >
                        <X size={18} />
                      </button>
                    </div>
                    <input
                      type="file"
                      id={name}
                      accept={accept}
                      onChange={handleFileChange}
                      className="file-input"
                      {...field}
                    />
                  </div>
                )}
              </div>
              {error && <span className="error-message">{error}</span>}
            </>
          );
        }}
      />
    </div>
  );
};

export default FileUpload;