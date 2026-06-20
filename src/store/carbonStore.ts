import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CarbonInputs, CarbonBreakdown, Assessment, AssessmentResult } from '@/types/carbon';
import { calculateCarbon, getDefaultInputs } from '@/lib/carbon/calculator';

interface CarbonState {
  inputs: CarbonInputs;
  breakdown: CarbonBreakdown | null;
  result: AssessmentResult | null;
  hasCompletedAssessment: boolean;
  lastAssessmentDate: string | null;
  assessmentHistory: Assessment[];

  setInputs: (inputs: Partial<CarbonInputs>) => void;
  runCalculation: () => void;
  resetAssessment: () => void;
}

export const useCarbonStore = create<CarbonState>()(
  persist(
    (set, get) => ({
      inputs: getDefaultInputs(),
      breakdown: null,
      result: null,
      hasCompletedAssessment: false,
      lastAssessmentDate: null,
      assessmentHistory: [],

      setInputs: (newInputs) =>
        set((state) => ({ inputs: { ...state.inputs, ...newInputs } })),

      runCalculation: () => {
        const { inputs, assessmentHistory } = get();
        const calcResult = calculateCarbon(inputs);
        const newAssessment: Assessment = {
          id: Math.random().toString(36).substring(7),
          userId: 'local',
          inputs,
          result: calcResult,
          createdAt: new Date().toISOString()
        };

        set({
          breakdown: calcResult.breakdown,
          result: calcResult,
          hasCompletedAssessment: true,
          lastAssessmentDate: new Date().toISOString(),
          assessmentHistory: [...assessmentHistory, newAssessment]
        });
      },

      resetAssessment: () =>
        set({
          inputs: getDefaultInputs(),
          breakdown: null,
          result: null,
          hasCompletedAssessment: false,
          lastAssessmentDate: null,
        }),
    }),
    {
      name: 'ecoquest-carbon',
    }
  )
);
