
import {Check } from 'lucide-react';
const ProgressBar = ({ currentStep, totalSteps }) => {
  const progress = (currentStep / totalSteps) * 100;
  
  return (
    <div className="progress-container">
      <div className="progress-steps">
        {[...Array(totalSteps)].map((_, index) => (
          <div
            key={index}
            className={`progress-step ${index < currentStep ? 'completed' : ''} ${
              index === currentStep - 1 ? 'active' : ''
            }`}
          >
            <div className="step-circle">
              {index < currentStep - 1 ? <Check size={16} /> : index + 1}
            </div>
            <span className="step-label">
              {index === 0 ? 'Personal' : index === 1 ? 'Professional' : 'Skills'}
            </span>
          </div>
        ))}
      </div>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
};

export default ProgressBar;