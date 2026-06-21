import type { CarbonInputs, CarbonBreakdown, AssessmentResult, IslandConfig, IslandState } from '@/types/carbon';
import {
  TRANSPORT_FACTORS,
  ENERGY_FACTORS,
  FOOD_FACTORS,
  SHOPPING_FACTORS,
  WASTE_FACTORS,
  DIGITAL_FACTORS,
} from './factors';

/**
 * Performs a comprehensive carbon footprint calculation based on the user's
 * advanced CarbonInputs. Computes greenhouse gas emissions for transportation,
 * home energy usage, dietary choices, shopping habits, waste management,
 * and digital footprints.
 * 
 * Returns the breakdown of emissions by category, the overall sustainability score,
 * the environmental impact risk level, and the largest emission contributor.
 * 
 * @param inputs - The detailed carbon footprint inputs from the user's assessment.
 * @returns The assessment result containing detailed breakdown and score.
 */
export function calculateCarbon(inputs: CarbonInputs): AssessmentResult {
  // ---- 1. Transport ----
  let transportEmissions = 0;
  // Car
  if (inputs.carFuelType !== 'none') {
    const weeklyKm = inputs.commuteDistanceKm * inputs.commuteDaysPerWeek * 2; // round trip commute
    const annualKm = weeklyKm * 52;
    if (inputs.carFuelType === 'electric') {
      transportEmissions += annualKm * TRANSPORT_FACTORS.electricKm;
    } else {
      const fuelPerKm = (inputs.carMileage || 8) / 100; // liters per km
      const annualLiters = annualKm * fuelPerKm;
      const fuelFactor = inputs.carFuelType === 'diesel' 
        ? TRANSPORT_FACTORS.fuelDiesel 
        : inputs.carFuelType === 'hybrid' 
          ? TRANSPORT_FACTORS.fuelHybrid 
          : TRANSPORT_FACTORS.fuelPetrol;
      transportEmissions += annualLiters * fuelFactor;
    }
  }
  // Motorcycle
  transportEmissions += inputs.motorcycleKmPerWeek * 52 * TRANSPORT_FACTORS.motorcycle;
  // Bus
  transportEmissions += inputs.busKmPerWeek * 52 * TRANSPORT_FACTORS.bus;
  // Metro
  transportEmissions += inputs.metroKmPerWeek * 52 * TRANSPORT_FACTORS.metro;
  // Ride-sharing
  transportEmissions += inputs.rideSharingTripsPerWeek * 10 * 52 * TRANSPORT_FACTORS.rideSharing; // assume 10km per trip
  // Flights
  transportEmissions += inputs.domesticFlightsPerYear * TRANSPORT_FACTORS.domesticFlight;
  transportEmissions += inputs.internationalFlightsPerYear * TRANSPORT_FACTORS.internationalFlight;

  const transport = transportEmissions / 1000; // to tonnes

  // ---- 2. Home Energy ----
  let energyEmissions = 0;
  const gridFactor = inputs.hasSolarPanels ? ENERGY_FACTORS.solarGrid : ENERGY_FACTORS.electricityGrid;
  energyEmissions += inputs.electricityKwhPerMonth * 12 * gridFactor;
  // AC usage
  energyEmissions += inputs.acUnitsCount * inputs.acUsageHoursPerDay * ENERGY_FACTORS.acUsageKwhPerHour * 30 * 12 * gridFactor;
  // Refrigerator
  energyEmissions += inputs.refrigeratorCount * ENERGY_FACTORS.refrigeratorAnnualKwh * gridFactor;
  // Washing Machine
  energyEmissions += inputs.washingMachineLoadsPerWeek * 52 * ENERGY_FACTORS.washingMachineKwhPerLoad * gridFactor;
  // Dryer
  energyEmissions += inputs.dryerLoadsPerWeek * 52 * ENERGY_FACTORS.dryerKwhPerLoad * gridFactor;
  // Water Heater
  energyEmissions += inputs.waterHeaterMinsPerDay * 365 * ENERGY_FACTORS.waterHeaterKwhPerMin * gridFactor;

  const energy = energyEmissions / 1000;

  // ---- 3. Food ----
  let foodEmissions = 0;
  foodEmissions += FOOD_FACTORS[inputs.dietCategory === 'vegetarian' ? 'vegetarian' : inputs.dietCategory === 'eggetarian' ? 'eggetarian' : 'non_vegetarian'];
  foodEmissions += inputs.redMeatMealsPerWeek * 52 * FOOD_FACTORS.redMeatMeal;
  foodEmissions += inputs.chickenMealsPerWeek * 52 * FOOD_FACTORS.chickenMeal;
  foodEmissions += inputs.fishMealsPerWeek * 52 * FOOD_FACTORS.fishMeal;
  foodEmissions += inputs.dairyServingsPerDay * 365 * FOOD_FACTORS.dairyServing;
  
  const packagedMap = { low: FOOD_FACTORS.packagedLow, medium: FOOD_FACTORS.packagedMedium, high: FOOD_FACTORS.packagedHigh };
  foodEmissions += packagedMap[inputs.packagedFoodConsumption];
  foodEmissions += inputs.foodDeliveryOrdersPerWeek * 52 * FOOD_FACTORS.deliveryOrder;

  const foodWasteMap = { low: FOOD_FACTORS.wasteLow, medium: FOOD_FACTORS.wasteMedium, high: FOOD_FACTORS.wasteHigh };
  foodEmissions += foodWasteMap[inputs.foodWasteLevel];

  const food = foodEmissions / 1000;

  // ---- 4. Shopping ----
  let shoppingEmissions = 0;
  shoppingEmissions += inputs.clothingItemsPerMonth * 12 * SHOPPING_FACTORS.clothingItem;
  shoppingEmissions += inputs.onlineOrdersPerMonth * 12 * SHOPPING_FACTORS.onlineOrder;
  shoppingEmissions += inputs.electronicsPerYear * SHOPPING_FACTORS.electronicDevice;
  
  const ffMap = { never: SHOPPING_FACTORS.fastFashionNever, sometimes: SHOPPING_FACTORS.fastFashionSometimes, always: SHOPPING_FACTORS.fastFashionAlways };
  shoppingEmissions += ffMap[inputs.fastFashionUsage];

  // Local shopping reduction (reduces clothing and online order shipping impact)
  const localDiscount = (inputs.localShoppingPercent / 100) * 0.2 * shoppingEmissions;
  shoppingEmissions = Math.max(0, shoppingEmissions - localDiscount);

  const shopping = shoppingEmissions / 1000;

  // ---- 5. Waste ----
  let wasteEmissions = 0;
  const plasticMap = { low: WASTE_FACTORS.plasticLow, medium: WASTE_FACTORS.plasticMedium, high: WASTE_FACTORS.plasticHigh };
  wasteEmissions += plasticMap[inputs.plasticUsage];

  const recyclingMap = { never: WASTE_FACTORS.recyclingNever, sometimes: WASTE_FACTORS.recyclingSometimes, always: WASTE_FACTORS.recyclingAlways };
  wasteEmissions += recyclingMap[inputs.recyclingHabit];

  const compostingMap = { never: WASTE_FACTORS.compostingNever, sometimes: WASTE_FACTORS.compostingSometimes, always: WASTE_FACTORS.compostingAlways };
  wasteEmissions += compostingMap[inputs.compostingHabit];

  const reusableMap = { never: WASTE_FACTORS.reusableNever, sometimes: WASTE_FACTORS.reusableSometimes, always: WASTE_FACTORS.reusableAlways };
  wasteEmissions += reusableMap[inputs.reusableProductsUsage];

  const waste = Math.max(0, wasteEmissions / 1000);

  // ---- 6. Digital Footprint ----
  let digitalEmissions = 0;
  digitalEmissions += inputs.streamingHoursPerDay * 365 * DIGITAL_FACTORS.streamingHour;
  digitalEmissions += inputs.gamingHoursPerDay * 365 * DIGITAL_FACTORS.gamingHour;
  digitalEmissions += inputs.cloudStorageGb * DIGITAL_FACTORS.cloudGbAnnual;
  digitalEmissions += inputs.videoConferencingHoursPerWeek * 52 * DIGITAL_FACTORS.videoConferencingHour;

  const digital = digitalEmissions / 1000;

  const total = Number((transport + energy + food + shopping + waste + digital).toFixed(2));

  const breakdown: CarbonBreakdown = {
    transport: Number(transport.toFixed(2)),
    energy: Number(energy.toFixed(2)),
    food: Number(food.toFixed(2)),
    shopping: Number(shopping.toFixed(2)),
    waste: Number(waste.toFixed(2)),
    digital: Number(digital.toFixed(2)),
    lifestyle: Number((waste + digital).toFixed(2)),
    total,
  };

  // Find largest contributor
  const categories: Array<{ name: keyof Omit<CarbonBreakdown, 'total' | 'lifestyle'>; value: number }> = [
    { name: 'transport', value: breakdown.transport },
    { name: 'energy', value: breakdown.energy },
    { name: 'food', value: breakdown.food },
    { name: 'shopping', value: breakdown.shopping },
    { name: 'waste', value: breakdown.waste },
    { name: 'digital', value: breakdown.digital },
  ];
  categories.sort((a, b) => b.value - a.value);
  const largestContributor = categories[0].name;

  // Sustainability score from 0 to 100. Lower is better. Baseline footprint of 12t = score 0.
  const sustainabilityScore = Math.max(0, Math.min(100, Math.round(100 - (total * 8.3))));

  let environmentalRisk: AssessmentResult['environmentalRisk'] = 'Moderate';
  if (total < 2) environmentalRisk = 'Excellent';
  else if (total < 4) environmentalRisk = 'Good';
  else if (total < 7) environmentalRisk = 'Moderate';
  else if (total < 10) environmentalRisk = 'High Impact';
  else environmentalRisk = 'Critical Impact';

  return {
    breakdown,
    sustainabilityScore,
    environmentalRisk,
    largestContributor,
  };
}

/**
 * Maps the user's total carbon emissions in tonnes of CO2e to a qualitative
 * state representing the condition of their twin world island.
 * 
 * @param totalCo2Tonnes - Total calculated carbon footprint in tonnes.
 * @returns The resulting state of the island.
 */
export function getIslandState(totalCo2Tonnes: number): IslandState {
  if (totalCo2Tonnes < 2) return 'paradise';
  if (totalCo2Tonnes < 4) return 'healthy';
  if (totalCo2Tonnes < 6) return 'stressed';
  if (totalCo2Tonnes < 8) return 'degraded';
  return 'crisis';
}

/**
 * Calculates a sustainability score percentage based on the user's total
 * carbon footprint. Useful for displaying progress bars.
 * 
 * @param total - Total footprint in tonnes of CO2e.
 * @returns An integer between 0 and 100 representing the score percentage.
 */
export function getScorePercent(total: number): number {
  return Math.max(0, Math.min(100, Math.round((total / 12) * 100)));
}

/**
 * Retrieves the complete configuration block (colors, smog, fog, birds, descriptions)
 * for the twin world island based on the user's total carbon footprint.
 * 
 * @param totalCo2Tonnes - Total calculated carbon footprint in tonnes.
 * @returns The fully populated configurations object for the 3D scene.
 */
export function getIslandConfig(totalCo2Tonnes: number): IslandConfig {
  const state = getIslandState(totalCo2Tonnes);

  const configs: Record<IslandState, IslandConfig> = {
    paradise: {
      state: 'paradise',
      treeCount: 80,
      treeHealth: 1.0,
      waterClarity: 1.0,
      fogDensity: 0,
      smogIntensity: 0,
      skyColor: '#1a3a5c',
      waterColor: '#0ea5e9',
      ambientColor: '#4ade80',
      hasBirds: true,
      hasSmog: false,
      label: 'Pristine Paradise',
      description: 'Your island thrives! Crystal waters, lush forests, and abundant wildlife.',
      emoji: '🌴',
    },
    healthy: {
      state: 'healthy',
      treeCount: 60,
      treeHealth: 0.85,
      waterClarity: 0.8,
      fogDensity: 0.1,
      smogIntensity: 0,
      skyColor: '#1e3a4c',
      waterColor: '#0c8bbf',
      ambientColor: '#22c55e',
      hasBirds: true,
      hasSmog: false,
      label: 'Healthy Haven',
      description: 'Your island is doing well. Small improvements can make it paradise.',
      emoji: '🌿',
    },
    stressed: {
      state: 'stressed',
      treeCount: 40,
      treeHealth: 0.6,
      waterClarity: 0.55,
      fogDensity: 0.3,
      smogIntensity: 0.2,
      skyColor: '#2d3a2a',
      waterColor: '#4a7a6a',
      ambientColor: '#86a028',
      hasBirds: false,
      hasSmog: true,
      label: 'Under Stress',
      description: 'Your island shows signs of strain. Wildlife is retreating.',
      emoji: '🍂',
    },
    degraded: {
      state: 'degraded',
      treeCount: 20,
      treeHealth: 0.3,
      waterClarity: 0.25,
      fogDensity: 0.6,
      smogIntensity: 0.6,
      skyColor: '#3a2a1a',
      waterColor: '#6b5a3a',
      ambientColor: '#c4821a',
      hasBirds: false,
      hasSmog: true,
      label: 'Severely Degraded',
      description: 'Your island is in crisis. Pollution is choking life out.',
      emoji: '🌫️',
    },
    crisis: {
      state: 'crisis',
      treeCount: 5,
      treeHealth: 0.05,
      waterClarity: 0.05,
      fogDensity: 1.0,
      smogIntensity: 1.0,
      skyColor: '#2a1010',
      waterColor: '#4a2a1a',
      ambientColor: '#c43030',
      hasBirds: false,
      hasSmog: true,
      label: 'Climate Crisis',
      description: 'Your island is devastated. Immediate action is critical.',
      emoji: '🔥',
    },
  };

  return configs[state];
}

/**
 * Generates the default set of CarbonInputs representing a standard
 * baseline user configuration. Used to initialize forms or fallback values.
 * 
 * @returns A fully populated CarbonInputs object with baseline averages.
 */
export function getDefaultInputs(): CarbonInputs {
  return {
    primaryTransportMode: 'car',
    commuteDistanceKm: 15,
    commuteDaysPerWeek: 5,
    carFuelType: 'petrol',
    carMileage: 8,
    motorcycleKmPerWeek: 0,
    busKmPerWeek: 0,
    metroKmPerWeek: 0,
    rideSharingTripsPerWeek: 1,
    domesticFlightsPerYear: 2,
    internationalFlightsPerYear: 1,

    electricityBill: 1500,
    electricityKwhPerMonth: 200,
    acUnitsCount: 1,
    acUsageHoursPerDay: 4,
    refrigeratorCount: 1,
    washingMachineLoadsPerWeek: 3,
    dryerLoadsPerWeek: 1,
    waterHeaterMinsPerDay: 15,
    hasSolarPanels: false,
    householdSize: 3,

    dietCategory: 'non_vegetarian',
    redMeatMealsPerWeek: 2,
    chickenMealsPerWeek: 3,
    fishMealsPerWeek: 1,
    dairyServingsPerDay: 2,
    packagedFoodConsumption: 'medium',
    foodDeliveryOrdersPerWeek: 2,
    foodWasteLevel: 'medium',

    onlineOrdersPerMonth: 4,
    clothingItemsPerMonth: 2,
    electronicsPerYear: 1,
    fastFashionUsage: 'sometimes',
    localShoppingPercent: 20,

    recyclingHabit: 'sometimes',
    compostingHabit: 'never',
    plasticUsage: 'medium',
    reusableProductsUsage: 'sometimes',

    streamingHoursPerDay: 3,
    gamingHoursPerDay: 1,
    cloudStorageGb: 50,
    videoConferencingHoursPerWeek: 5,
  };
}

/**
 * Calculates independent health scores for 5 environmental dimensions based
 * on the user's carbon footprint breakdown and completed challenges.
 * 
 * Each dimension is mapped to specific category emissions, with daily challenges
 * providing a recovery bonus.
 * 
 * @param breakdown - The calculated carbon breakdown.
 * @param completedChallengesCount - Number of challenges the user completed.
 * @returns Object containing percentages for forestHealth, airQuality, waterQuality, biodiversity, and climateStability.
 */
export function calculateEnvironmentalHealth(
  breakdown: CarbonBreakdown,
  completedChallengesCount: number
): {
  forestHealth: number;
  airQuality: number;
  waterQuality: number;
  biodiversity: number;
  climateStability: number;
} {
  const challengeBonus = completedChallengesCount * 2.5;

  const forestHealth = Math.max(0, Math.min(100, Math.round(100 - (breakdown.shopping * 15 + breakdown.energy * 5) + challengeBonus)));
  const airQuality = Math.max(0, Math.min(100, Math.round(100 - (breakdown.transport * 15 + breakdown.energy * 10) + challengeBonus)));
  const waterQuality = Math.max(0, Math.min(100, Math.round(100 - (breakdown.waste * 60) + challengeBonus)));
  const biodiversity = Math.max(0, Math.min(100, Math.round(100 - (breakdown.food * 12 + breakdown.shopping * 10) + challengeBonus)));
  const climateStability = Math.max(0, Math.min(100, Math.round(100 - (breakdown.total * 6.5) + challengeBonus)));

  return {
    forestHealth,
    airQuality,
    waterQuality,
    biodiversity,
    climateStability,
  };
}
