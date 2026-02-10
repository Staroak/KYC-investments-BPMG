"use client";

const STEPS = ["Personal", "Financial", "Experience", "Risk", "Consent", "Review"];

export default function StepIndicator({ currentStep }: { currentStep: number }) {
  return (
    <div className="step-indicator">
      {STEPS.map((label, i) => {
        const stepNum = i + 1;
        let className = "step-dot";
        if (stepNum === currentStep) className += " active";
        else if (stepNum < currentStep) className += " completed";
        return (
          <div key={label} className={className}>
            {stepNum}. {label}
          </div>
        );
      })}
    </div>
  );
}
