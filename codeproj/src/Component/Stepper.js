import React from 'react';
import './Stepper.css';

const Stepper = ({ steps, currentStep }) => {
  return (
    <div className="stepper-container">
      {steps.map((step, index) => {
        const isCompleted = index <= currentStep;
        const isLast = index === steps.length - 1;

        return (
          <div className="step-wrapper" key={index}>
            <div className="step-content">
              <div className={`step-circle ${isCompleted ? 'completed' : ''}`} />
              {!isLast && (
                <div className={`step-line ${index < currentStep ? 'completed' : ''}`} />
              )}
              <div className="step-info">{step.info}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Stepper;
