interface FormProgressProps {
  currentStep: number
  totalSteps: number
  steps: string[]
}

export function FormProgress({ currentStep, totalSteps, steps }: FormProgressProps) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        {steps.map((step, i) => (
          <div key={i} className="flex flex-col items-center flex-1">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm ${
                i < currentStep
                  ? "bg-verde text-white"
                  : i === currentStep
                    ? "bg-navy text-white"
                    : "bg-gray-200 text-gray-600"
              }`}
              aria-current={i === currentStep ? "step" : undefined}
            >
              {i + 1}
            </div>
            <p className="text-xs text-gray-600 mt-2 text-center">{step}</p>
          </div>
        ))}
      </div>
      <div className="w-full bg-gray-200 h-1 rounded-full overflow-hidden">
        <div
          className="bg-navy h-full transition-all duration-300"
          style={{ width: `${(currentStep / totalSteps) * 100}%` }}
          role="progressbar"
          aria-valuenow={currentStep}
          aria-valuemin={0}
          aria-valuemax={totalSteps}
        ></div>
      </div>
    </div>
  )
}
