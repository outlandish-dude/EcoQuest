import { describe, it, expect } from 'vitest';
import { calculateCarbon, getIslandState, getIslandConfig, getScorePercent, getDefaultInputs } from './calculator';

describe('Carbon Calculator', () => {
  it('calculates carbon emissions accurately for default inputs', () => {
    const inputs = getDefaultInputs();
    const result = calculateCarbon(inputs);
    
    // Test the specific fields
    expect(result.breakdown).toHaveProperty('transport');
    expect(result.breakdown).toHaveProperty('energy');
    expect(result.breakdown).toHaveProperty('food');
    expect(result.breakdown).toHaveProperty('shopping');
    expect(result.breakdown).toHaveProperty('lifestyle');
    expect(result.breakdown).toHaveProperty('total');
    
    expect(result.breakdown.total).toBeGreaterThan(0);
  });

  it('calculates zero transport emissions when transport habits are extremely low/zero', () => {
    const inputs = getDefaultInputs();
    inputs.commuteDistanceKm = 0;
    inputs.commuteDaysPerWeek = 0;
    inputs.carFuelType = 'none';
    inputs.motorcycleKmPerWeek = 0;
    inputs.busKmPerWeek = 0;
    inputs.metroKmPerWeek = 0;
    inputs.rideSharingTripsPerWeek = 0;
    inputs.domesticFlightsPerYear = 0;
    inputs.internationalFlightsPerYear = 0;
    
    const result = calculateCarbon(inputs);
    expect(result.breakdown.transport).toBe(0);
  });

  it('evaluates island states correctly based on total emissions', () => {
    expect(getIslandState(1.5)).toBe('paradise');
    expect(getIslandState(3)).toBe('healthy');
    expect(getIslandState(5)).toBe('stressed');
    expect(getIslandState(7)).toBe('degraded');
    expect(getIslandState(10)).toBe('crisis');
  });

  it('returns valid island configuration for each state', () => {
    const config = getIslandConfig(1.5);
    expect(config.state).toBe('paradise');
    expect(config.hasSmog).toBe(false);
    expect(config.treeCount).toBe(80);
    
    const crisisConfig = getIslandConfig(12);
    expect(crisisConfig.state).toBe('crisis');
    expect(crisisConfig.hasSmog).toBe(true);
    expect(crisisConfig.treeCount).toBe(5);
  });

  it('calculates score percentage correctly', () => {
    expect(getScorePercent(6)).toBe(50);
    expect(getScorePercent(12)).toBe(100);
    expect(getScorePercent(24)).toBe(100); // Caps at 100
  });
});
