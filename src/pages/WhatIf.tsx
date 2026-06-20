import { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useCarbonStore } from '../store/carbonStore';
import { calculateCarbon } from '../lib/carbon/calculator';
import { Leaf, DollarSign, TreePine, ShieldAlert } from 'lucide-react';

export const WhatIf = () => {
  const { inputs, breakdown, hasCompletedAssessment } = useCarbonStore();

  const [vegetarian, setVegetarian] = useState(false);
  const [sellCar, setSellCar] = useState(false);
  const [publicTransit, setPublicTransit] = useState(false);
  const [solarPanels, setSolarPanels] = useState(false);
  const [zeroFlights, setZeroFlights] = useState(false);

  if (!hasCompletedAssessment || !breakdown || !inputs) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
        <ShieldAlert className="w-16 h-16 text-slate-500" />
        <div>
          <h2 className="text-2xl font-bold text-white">Assessment Required</h2>
          <p className="text-slate-400 max-w-sm mt-2 font-medium">Please complete your carbon assessment to unlock the future simulation sandbox.</p>
        </div>
      </div>
    );
  }

  // Calculate modified inputs
  const simulatedInputs = {
    ...inputs,
    ...(vegetarian ? { dietCategory: 'vegetarian' as const, redMeatMealsPerWeek: 0, chickenMealsPerWeek: 0, fishMealsPerWeek: 0 } : {}),
    ...(sellCar ? { carFuelType: 'none' as const, commuteDistanceKm: 0, commuteDaysPerWeek: 0 } : {}),
    ...(publicTransit ? { primaryTransportMode: 'metro' as const, busKmPerWeek: 150, metroKmPerWeek: 150, carFuelType: 'none' as const } : {}),
    ...(solarPanels ? { hasSolarPanels: true } : {}),
    ...(zeroFlights ? { domesticFlightsPerYear: 0, internationalFlightsPerYear: 0 } : {}),
  };

  const currentTotal = breakdown.total;
  const simulatedTotal = calculateCarbon(simulatedInputs).breakdown.total;
  const savedCo2PerYear = Math.max(0, currentTotal - simulatedTotal); // in tonnes

  // Calculate Financial Savings estimates
  let moneySavedPerYear = 0;
  if (vegetarian) moneySavedPerYear += 400; // savings from meat reduction
  if (sellCar) moneySavedPerYear += 1200; // petrol/maintenance savings
  if (publicTransit) moneySavedPerYear += 600; // commuting efficiency
  if (solarPanels) moneySavedPerYear += 800; // energy bill reduction
  if (zeroFlights) moneySavedPerYear += 1000; // travel costs

  const treeEquivalent = Math.round((savedCo2PerYear * 1000) / 21.7); // 21.7 kg of CO2 absorbed by mature tree annually

  return (
    <div className="space-y-6 max-w-5xl mx-auto py-6">
      <div>
        <h1 className="text-3xl font-display font-bold text-white mb-2">"What If" Future Simulator</h1>
        <p className="text-slate-400">Simulate major lifestyle changes to project your impact over 1, 5, and 10 years.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Toggle Panel */}
        <Card className="lg:col-span-1 space-y-6">
          <h3 className="text-lg font-semibold text-white">Lifestyle Toggles</h3>
          
          <div className="space-y-4">
            <label className="flex items-center gap-3 bg-surface-elevated p-3 rounded-xl border border-surface-border cursor-pointer hover:bg-surface-elevated/80 transition-colors">
              <input type="checkbox" checked={vegetarian} onChange={e => setVegetarian(e.target.checked)} className="w-5 h-5 accent-eco-500 rounded" />
              <div>
                <p className="text-white font-medium text-sm">Go Vegetarian</p>
                <p className="text-xs text-slate-400">Eliminate meat consumption entirely.</p>
              </div>
            </label>

            <label className="flex items-center gap-3 bg-surface-elevated p-3 rounded-xl border border-surface-border cursor-pointer hover:bg-surface-elevated/80 transition-colors">
              <input type="checkbox" checked={sellCar} onChange={e => setSellCar(e.target.checked)} className="w-5 h-5 accent-eco-500 rounded" />
              <div>
                <p className="text-white font-medium text-sm">Sell Passenger Car</p>
                <p className="text-xs text-slate-400">Remove personal vehicle emissions.</p>
              </div>
            </label>

            <label className="flex items-center gap-3 bg-surface-elevated p-3 rounded-xl border border-surface-border cursor-pointer hover:bg-surface-elevated/80 transition-colors">
              <input type="checkbox" checked={publicTransit} onChange={e => setPublicTransit(e.target.checked)} className="w-5 h-5 accent-eco-500 rounded" />
              <div>
                <p className="text-white font-medium text-sm">Commute via Public Transit</p>
                <p className="text-xs text-slate-400">Switch daily commutes to bus/metro.</p>
              </div>
            </label>

            <label className="flex items-center gap-3 bg-surface-elevated p-3 rounded-xl border border-surface-border cursor-pointer hover:bg-surface-elevated/80 transition-colors">
              <input type="checkbox" checked={solarPanels} onChange={e => setSolarPanels(e.target.checked)} className="w-5 h-5 accent-eco-500 rounded" />
              <div>
                <p className="text-white font-medium text-sm">Install Rooftop Solar</p>
                <p className="text-xs text-slate-400">Convert energy baseline to renewable solar grid.</p>
              </div>
            </label>

            <label className="flex items-center gap-3 bg-surface-elevated p-3 rounded-xl border border-surface-border cursor-pointer hover:bg-surface-elevated/80 transition-colors">
              <input type="checkbox" checked={zeroFlights} onChange={e => setZeroFlights(e.target.checked)} className="w-5 h-5 accent-eco-500 rounded" />
              <div>
                <p className="text-white font-medium text-sm">Zero Flights (Travel Local)</p>
                <p className="text-xs text-slate-400">Skip all domestic and international flights.</p>
              </div>
            </label>
          </div>
        </Card>

        {/* Projection Panel */}
        <Card className="lg:col-span-2 space-y-8 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">Impact Projections</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* 1 Year */}
              <div className="bg-surface-elevated border border-surface-border rounded-2xl p-4 text-center">
                <p className="text-eco-400 font-bold text-sm">1 Year Impact</p>
                <div className="my-4">
                  <p className="text-2xl font-bold text-white">{(savedCo2PerYear).toFixed(1)}t</p>
                  <p className="text-xs text-slate-400">CO₂ Reduced</p>
                </div>
                <div className="space-y-1 text-xs text-slate-400">
                  <p className="text-emerald-400 font-semibold">${moneySavedPerYear} Saved</p>
                  <p className="text-sky-400 font-semibold">{treeEquivalent} Trees Planted</p>
                </div>
              </div>

              {/* 5 Years */}
              <div className="bg-surface-elevated border border-surface-border rounded-2xl p-4 text-center">
                <p className="text-eco-400 font-bold text-sm">5 Year Impact</p>
                <div className="my-4">
                  <p className="text-2xl font-bold text-white">{(savedCo2PerYear * 5).toFixed(1)}t</p>
                  <p className="text-xs text-slate-400">CO₂ Reduced</p>
                </div>
                <div className="space-y-1 text-xs text-slate-400">
                  <p className="text-emerald-400 font-semibold">${moneySavedPerYear * 5} Saved</p>
                  <p className="text-sky-400 font-semibold">{treeEquivalent * 5} Trees Planted</p>
                </div>
              </div>

              {/* 10 Years */}
              <div className="bg-surface-elevated border border-surface-border rounded-2xl p-4 text-center">
                <p className="text-eco-400 font-bold text-sm">10 Year Impact</p>
                <div className="my-4">
                  <p className="text-2xl font-bold text-white">{(savedCo2PerYear * 10).toFixed(1)}t</p>
                  <p className="text-xs text-slate-400">CO₂ Reduced</p>
                </div>
                <div className="space-y-1 text-xs text-slate-400">
                  <p className="text-emerald-400 font-semibold">${moneySavedPerYear * 10} Saved</p>
                  <p className="text-sky-400 font-semibold">{treeEquivalent * 10} Trees Planted</p>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-surface-border pt-6 flex flex-wrap justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-eco-500/10 flex items-center justify-center text-eco-400">
                <Leaf className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Interactive Sandbox</p>
                <p className="text-xs text-slate-400">Toggle values to dynamically project cumulative metrics.</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-500">Projected Emissions</p>
              <p className="text-2xl font-bold text-white">{simulatedTotal.toFixed(2)} t CO₂e/yr</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
