import type { CarbonContext } from '@/types/carbon';

interface ContextResult {
  contexts: CarbonContext[];
  headline: string;
}

export function getCarbonContext(kgCo2: number): ContextResult {
  const tonnes = kgCo2 / 1000;

  // Trees needed to offset (1 tree = ~21 kg CO2/year)
  const trees = Math.round(kgCo2 / 21);

  // Car km equivalent (petrol car avg 192g/km)
  const carKm = Math.round(kgCo2 / 0.192);

  // Beef burgers (1 burger ≈ 3 kg CO2e)
  const burgers = Math.round(kgCo2 / 3);

  // Phone charges (1 charge ≈ 8.22g CO2)
  const phoneCharges = Math.round(kgCo2 / 0.00822);

  // Flights (London-NYC ≈ 1,400 kg CO2e)
  const flights = Number((kgCo2 / 1400).toFixed(1));

  // Months of powering a home (avg Indian home ≈ 200 kWh/month × 0.82)
  const homeMonths = Number((kgCo2 / (200 * 0.82)).toFixed(1));

  const contexts: CarbonContext[] = [
    {
      icon: '🌳',
      label: 'Tree Equivalents',
      description: `${trees.toLocaleString()} trees must grow for a year to offset this`,
    },
    {
      icon: '🚗',
      label: 'Driving Distance',
      description: `Equivalent to driving ${carKm.toLocaleString()} km in a petrol car`,
    },
    {
      icon: '🍔',
      label: 'Beef Burgers',
      description: `Same as the carbon from ${burgers.toLocaleString()} beef burgers`,
    },
    {
      icon: '✈️',
      label: 'Flight Equivalent',
      description: flights < 0.1
        ? `Just a fraction of one short-haul flight`
        : `Equivalent to ${flights} transatlantic flights`,
    },
    {
      icon: '🏠',
      label: 'Home Energy',
      description: `Powers an average home for ${homeMonths} months`,
    },
    {
      icon: '📱',
      label: 'Phone Charges',
      description: `Same energy as charging your phone ${phoneCharges.toLocaleString()} times`,
    },
  ];

  let headline: string;
  if (tonnes < 1) {
    headline = `✨ Exceptional! You're a carbon champion!`;
  } else if (tonnes < 2) {
    headline = `🌱 Outstanding — well below the global average of 4.7t`;
  } else if (tonnes < 4) {
    headline = `🌿 Good — you're below the global average`;
  } else if (tonnes < 7) {
    headline = `⚠️ Around the global average — room to improve`;
  } else if (tonnes < 10) {
    headline = `🔴 Above average — your island is under stress`;
  } else {
    headline = `🚨 High impact — your island is in crisis mode`;
  }

  return { contexts, headline };
}

export function formatCo2(kgCo2: number): string {
  if (kgCo2 >= 1000) {
    return `${(kgCo2 / 1000).toFixed(1)} tCO₂e`;
  }
  return `${Math.round(kgCo2)} kgCO₂e`;
}

export function getGlobalComparison(totalTonnes: number): {
  percentile: number;
  label: string;
  color: string;
} {
  // Global average ~4.7t, India average ~1.9t, US average ~14.5t
  if (totalTonnes < 1) return { percentile: 5, label: 'Top 5% lowest', color: '#22c55e' };
  if (totalTonnes < 2) return { percentile: 15, label: 'Top 15% lowest', color: '#4ade80' };
  if (totalTonnes < 3.5) return { percentile: 35, label: 'Below global average', color: '#a3e635' };
  if (totalTonnes < 5) return { percentile: 50, label: 'Near global average', color: '#facc15' };
  if (totalTonnes < 8) return { percentile: 70, label: 'Above global average', color: '#fb923c' };
  if (totalTonnes < 12) return { percentile: 85, label: 'High impact', color: '#f87171' };
  return { percentile: 95, label: 'Very high impact', color: '#ef4444' };
}
