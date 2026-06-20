export interface CarbonInputs {
  // Transport
  primaryTransportMode: 'car' | 'motorcycle' | 'bus' | 'metro' | 'walk_cycle' | 'none';
  commuteDistanceKm: number;
  commuteDaysPerWeek: number;
  carFuelType: 'petrol' | 'diesel' | 'electric' | 'hybrid' | 'none';
  carMileage: number; // liters/100km
  motorcycleKmPerWeek: number;
  busKmPerWeek: number;
  metroKmPerWeek: number;
  rideSharingTripsPerWeek: number;
  domesticFlightsPerYear: number;
  internationalFlightsPerYear: number;

  // Home Energy
  electricityBill: number;
  electricityKwhPerMonth: number;
  acUnitsCount: number;
  acUsageHoursPerDay: number;
  refrigeratorCount: number;
  washingMachineLoadsPerWeek: number;
  dryerLoadsPerWeek: number;
  waterHeaterMinsPerDay: number;
  hasSolarPanels: boolean;
  householdSize: number;

  // Food
  dietCategory: 'vegetarian' | 'eggetarian' | 'non_vegetarian';
  redMeatMealsPerWeek: number;
  chickenMealsPerWeek: number;
  fishMealsPerWeek: number;
  dairyServingsPerDay: number;
  packagedFoodConsumption: 'low' | 'medium' | 'high';
  foodDeliveryOrdersPerWeek: number;
  foodWasteLevel: 'low' | 'medium' | 'high';

  // Shopping
  onlineOrdersPerMonth: number;
  clothingItemsPerMonth: number;
  electronicsPerYear: number;
  fastFashionUsage: 'never' | 'sometimes' | 'always';
  localShoppingPercent: number;

  // Waste
  recyclingHabit: 'never' | 'sometimes' | 'always';
  compostingHabit: 'never' | 'sometimes' | 'always';
  plasticUsage: 'low' | 'medium' | 'high';
  reusableProductsUsage: 'never' | 'sometimes' | 'always';

  // Digital Footprint
  streamingHoursPerDay: number;
  gamingHoursPerDay: number;
  cloudStorageGb: number;
  videoConferencingHoursPerWeek: number;
}

export interface CarbonBreakdown {
  transport: number;
  energy: number;
  food: number;
  shopping: number;
  waste: number;
  digital: number;
  lifestyle: number; // sum of waste + digital + other lifestyle factors for compatibility
  total: number;
}

export interface EnvironmentalHealth {
  forestHealth: number;
  airQuality: number;
  waterQuality: number;
  biodiversity: number;
  climateStability: number;
}

export interface AssessmentResult {
  breakdown: CarbonBreakdown;
  sustainabilityScore: number;
  environmentalRisk: 'Excellent' | 'Good' | 'Moderate' | 'High Impact' | 'Critical Impact';
  largestContributor: 'transport' | 'energy' | 'food' | 'shopping' | 'waste' | 'digital';
}

export interface Assessment {
  id: string;
  userId: string;
  inputs: CarbonInputs;
  result: AssessmentResult;
  createdAt: string;
}

export interface CarbonContext {
  icon: string;
  label: string;
  description: string;
}

export type IslandState = 'paradise' | 'healthy' | 'stressed' | 'degraded' | 'crisis';

export interface IslandConfig {
  state: IslandState;
  treeCount: number;
  treeHealth: number; // 0-1
  waterClarity: number; // 0-1
  fogDensity: number; // 0-1
  smogIntensity: number; // 0-1
  skyColor: string;
  waterColor: string;
  ambientColor: string;
  hasBirds: boolean;
  hasSmog: boolean;
  label: string;
  description: string;
  emoji: string;
}
