import { describe, it, expect, beforeEach } from 'vitest';
import { useCarbonStore } from './carbonStore';
import { getDefaultInputs } from '@/lib/carbon/calculator';

describe('Carbon Store', () => {
  beforeEach(() => {
    // Reset the store
    useCarbonStore.getState().resetAssessment();
  });

  it('initializes with default inputs', () => {
    const { inputs, hasCompletedAssessment, breakdown } = useCarbonStore.getState();
    expect(inputs).toEqual(getDefaultInputs());
    expect(hasCompletedAssessment).toBe(false);
    expect(breakdown).toBeNull();
  });

  it('updates inputs correctly', () => {
    const { setInputs } = useCarbonStore.getState();
    
    setInputs({ carKmPerWeek: 500, carType: 'electric' });
    
    const { inputs } = useCarbonStore.getState();
    expect(inputs.carKmPerWeek).toBe(500);
    expect(inputs.carType).toBe('electric');
    // Ensure others are untouched
    expect(inputs.flightsPerYear).toBe(getDefaultInputs().flightsPerYear);
  });

  it('runs calculation and updates state', () => {
    const { runCalculation } = useCarbonStore.getState();
    
    runCalculation();
    
    const { breakdown, hasCompletedAssessment, lastAssessmentDate } = useCarbonStore.getState();
    
    expect(breakdown).toBeDefined();
    expect(breakdown?.total).toBeGreaterThan(0);
    expect(hasCompletedAssessment).toBe(true);
    expect(lastAssessmentDate).toBeDefined();
  });
});
