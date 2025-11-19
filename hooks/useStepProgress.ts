// hooks/useStepProgress.ts
import { useState } from 'react'
import { Step } from '@/components/StepProgress'

export const useStepProgress = (
  initialSteps: Step[],
  initialCurrentStep: number = 1
) => {
  const [steps, setSteps] = useState<Step[]>(initialSteps)
  const [currentStep, setCurrentStep] = useState<number>(initialCurrentStep)

  const updateStepStatus = (stepId: number, status: Step['status']) => {
    setSteps((prevSteps) =>
      prevSteps.map((step) => (step.id === stepId ? { ...step, status } : step))
    )
  }

  const goToStep = (stepId: number) => {
    // Update all steps status based on the new current step
    const updatedSteps = steps.map((step) => {
      if (step.id < stepId) {
        return { ...step, status: 'completed' as const }
      } else if (step.id === stepId) {
        return { ...step, status: 'in-progress' as const }
      } else {
        return { ...step, status: 'not-started' as const }
      }
    })

    setSteps(updatedSteps)
    setCurrentStep(stepId)
  }

  const nextStep = () => {
    if (currentStep < steps.length) {
      goToStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      goToStep(currentStep - 1)
    }
  }

  return {
    steps,
    currentStep,
    goToStep,
    nextStep,
    prevStep,
    updateStepStatus,
  }
}
