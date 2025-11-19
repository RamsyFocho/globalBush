// components/StepProgress.tsx
import React from 'react'
import { Check, MapPin, FileText, User, CreditCard } from 'lucide-react'

export interface Step {
  id: number
  title: string
  status: 'completed' | 'in-progress' | 'not-started'
  description?: string
  icon?: React.ReactNode
}

interface StepProgressProps {
  steps: Step[]
  currentStep: number
  className?: string
  showConnectors?: boolean
}

const StepProgress: React.FC<StepProgressProps> = ({
  steps,
  currentStep,
  className = '',
  showConnectors = true,
}) => {
  const getStepIcon = (step: Step, index: number) => {
    // If custom icon is provided, use it
    if (step.icon) return step.icon

    // Default icons based on step title or index
    const defaultIcons = {
      1: <MapPin className="w-4 h-4" />,
      2: <FileText className="w-4 h-4" />,
      3: <User className="w-4 h-4" />,
      4: <CreditCard className="w-4 h-4" />,
    }

    return (
      defaultIcons[step.id as keyof typeof defaultIcons] || (
        <Check className="w-4 h-4" />
      )
    )
  }

  const getStepStatus = (stepId: number) => {
    const step = steps.find((s) => s.id === stepId)
    return step?.status || 'not-started'
  }

  const getStepColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500 border-green-500 text-white'
      case 'in-progress':
        return 'bg-blue-600 border-blue-600 text-white'
      default:
        return 'bg-white border-slate-300 text-slate-400'
    }
  }

  const getConnectorColor = (stepId: number) => {
    const currentIndex = steps.findIndex((s) => s.id === stepId)
    if (currentIndex === steps.length - 1) return ''

    const nextStepStatus = getStepStatus(steps[currentIndex + 1].id)
    return getStepStatus(stepId) === 'completed'
      ? 'bg-green-500'
      : 'bg-slate-300'
  }

  const getTextColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-600'
      case 'in-progress':
        return 'text-blue-600'
      default:
        return 'text-slate-500'
    }
  }

  // Calculate progress percentage for mobile
  const progressPercentage = ((currentStep - 1) / (steps.length - 1)) * 100

  return (
    <div className={`bg-white border-b border-slate-200 ${className}`}>
      {/* Mobile View - Simple Progress Bar */}
      <div className="lg:hidden">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-700">
              Step {currentStep} of {steps.length}
            </span>
            <span className="text-sm text-slate-500">
              {steps[currentStep - 1]?.title}
            </span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Desktop View - Full Step Progress with Icons */}
      <div className="hidden lg:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-center">
            <div className="w-full max-w-4xl">
              <div className="flex items-center justify-center">
                {steps.map((step, index) => (
                  <React.Fragment key={step.id}>
                    <div className="flex flex-col items-center flex-1 max-w-[180px]">
                      <div className="flex items-center w-full">
                        <div className="flex flex-col items-center text-center w-full">
                          {/* Step Number and Icon Container */}
                          <div className="flex flex-col items-center gap-1 mb-2">
                            {/* Step Number */}
                            <span
                              className={`
                                text-xs font-semibold
                                ${
                                  step.status === 'completed'
                                    ? 'text-green-600'
                                    : step.status === 'in-progress'
                                      ? 'text-blue-600'
                                      : 'text-slate-400'
                                }
                              `}
                            >
                              Step {step.id}
                            </span>

                            {/* Step Circle with Icon */}
                            <div
                              className={`
                                w-10 h-10 rounded-full border-2 flex items-center justify-center
                                transition-all duration-300
                                ${getStepColor(step.status)}
                              `}
                            >
                              {step.status === 'completed' ? (
                                <Check className="w-4 h-4" />
                              ) : (
                                getStepIcon(step, index)
                              )}
                            </div>
                          </div>

                          {/* Step Title */}
                          <span
                            className={`text-sm font-medium mb-1 ${getTextColor(step.status)}`}
                          >
                            {step.title}
                          </span>

                          {/* Step Description */}
                          {step.description && (
                            <span
                              className={`text-xs ${getTextColor(step.status)}`}
                            >
                              {step.description}
                            </span>
                          )}
                        </div>

                        {/* Connector Line */}
                        {showConnectors && index < steps.length - 1 && (
                          <div
                            className={`flex-1 h-0.5 mx-4 transition-all duration-300 ${getConnectorColor(step.id)}`}
                          />
                        )}
                      </div>
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StepProgress
