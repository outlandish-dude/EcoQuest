// Advanced Emission factors based on IPCC, EPA, and open-source carbon values
// All values in kgCO2e per unit

export const TRANSPORT_FACTORS = {
  // Fuel emission factors (kgCO2e per liter)
  fuelPetrol: 2.31,
  fuelDiesel: 2.68,
  fuelHybrid: 1.5,
  electricKm: 0.05, // kgCO2e/km

  // Travel modes (kgCO2e per km)
  motorcycle: 0.12,
  bus: 0.08,
  metro: 0.04,
  rideSharing: 0.15,

  // Flights (kgCO2e per trip)
  domesticFlight: 150.0,
  internationalFlight: 900.0,
} as const;

export const ENERGY_FACTORS = {
  // Grid average (kgCO2e per kWh)
  electricityGrid: 0.82,
  solarGrid: 0.05,

  // Appliances (annual consumption / constants)
  acUsageKwhPerHour: 1.2,
  refrigeratorAnnualKwh: 350,
  washingMachineKwhPerLoad: 0.5,
  dryerKwhPerLoad: 2.5,
  waterHeaterKwhPerMin: 0.05,
} as const;

export const FOOD_FACTORS = {
  // Diet baselines (kgCO2e/year)
  vegetarian: 1000,
  eggetarian: 1300,
  non_vegetarian: 1800,

  // Individual meals/servings (kgCO2e)
  redMeatMeal: 7.2,
  chickenMeal: 1.8,
  fishMeal: 1.6,
  dairyServing: 0.8,

  // Packaged food annual additions (kgCO2e/year)
  packagedLow: 100,
  packagedMedium: 300,
  packagedHigh: 600,

  // Food delivery (kgCO2e per delivery)
  deliveryOrder: 0.6,

  // Food waste (kgCO2e/year)
  wasteLow: 50,
  wasteMedium: 150,
  wasteHigh: 300,
} as const;

export const SHOPPING_FACTORS = {
  clothingItem: 20,
  onlineOrder: 0.5,
  electronicDevice: 200,

  fastFashionNever: 0,
  fastFashionSometimes: 150,
  fastFashionAlways: 400,
} as const;

export const WASTE_FACTORS = {
  plasticLow: 100,
  plasticMedium: 250,
  plasticHigh: 500,

  recyclingNever: 0,
  recyclingSometimes: -50,
  recyclingAlways: -150,

  compostingNever: 0,
  compostingSometimes: -40,
  compostingAlways: -100,

  reusableNever: 0,
  reusableSometimes: -40,
  reusableAlways: -120,
} as const;

export const DIGITAL_FACTORS = {
  streamingHour: 0.02, // kgCO2e/hour
  gamingHour: 0.1, // kgCO2e/hour
  cloudGbAnnual: 0.007, // kgCO2e per GB per year
  videoConferencingHour: 0.05, // kgCO2e/hour
} as const;
