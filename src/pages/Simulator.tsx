import { useState, useEffect } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useNavigate } from 'react-router-dom';
import { useCarbonStore } from '../store/carbonStore';
import { calculateCarbon } from '@/lib/carbon/calculator';

export const Simulator = () => {
  const navigate = useNavigate();
  const { inputs, breakdown, hasCompletedAssessment } = useCarbonStore();
  const [simulatedInputs, setSimulatedInputs] = useState(inputs);

  useEffect(() => {
    if (inputs) {
      setFormData(inputs);
    }
  }, [inputs]);

  const [formData, setFormData] = useState(inputs);

  if (!hasCompletedAssessment || !breakdown || !formData) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
        <div className="text-6xl mb-2">🎛️</div>
        <div>
          <h2 className="text-3xl font-display font-bold text-white mb-2">Impact Simulator</h2>
          <p className="text-slate-400 max-w-md mx-auto">Complete your carbon assessment first to unlock the simulator and see how changing your habits affects your footprint.</p>
        </div>
        <Button onClick={() => navigate('/assessment')} size="lg">Start Assessment</Button>
      </div>
    );
  }

  const simulatedResult = calculateCarbon(formData);
  const simulatedBreakdown = simulatedResult.breakdown;
  const savedCo2 = breakdown.total - simulatedBreakdown.total;
  const savedPercentage = (savedCo2 / breakdown.total) * 100;
  const treeEquivalent = Math.max(0, Math.round((savedCo2 * 1000) / 21.7));

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: Number(value)
    }));
  };

  return (
    <div className="space-y-6">
      <div className="mb-4">
        <h1 className="text-3xl font-display font-bold text-white mb-2">Impact Simulator</h1>
        <p className="text-slate-400">Tweak your habits to see the potential impact on your carbon footprint.</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="flex flex-col gap-6">
          <h2 className="text-xl font-bold text-white">Habit Sliders</h2>
          
          <div className="space-y-6">
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-medium text-slate-300">Red Meat meals per week</label>
                <span className="text-sm text-eco-400">{formData.redMeatMealsPerWeek}</span>
              </div>
              <input type="range" name="redMeatMealsPerWeek" className="w-full accent-eco-500" min="0" max="21" step="1" value={formData.redMeatMealsPerWeek} onChange={handleChange} />
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-medium text-slate-300">Bus Commute (km/week)</label>
                <span className="text-sm text-eco-400">{formData.busKmPerWeek} km</span>
              </div>
              <input type="range" name="busKmPerWeek" className="w-full accent-eco-500" min="0" max="500" step="10" value={formData.busKmPerWeek} onChange={handleChange} />
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-medium text-slate-300">Electricity (kWh/month)</label>
                <span className="text-sm text-eco-400">{formData.electricityKwhPerMonth} kWh</span>
              </div>
              <input type="range" name="electricityKwhPerMonth" className="w-full accent-eco-500" min="50" max="2000" step="50" value={formData.electricityKwhPerMonth} onChange={handleChange} />
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-medium text-slate-300">Domestic Flights per year</label>
                <span className="text-sm text-eco-400">{formData.domesticFlightsPerYear}</span>
              </div>
              <input type="range" name="domesticFlightsPerYear" className="w-full accent-eco-500" min="0" max="10" step="1" value={formData.domesticFlightsPerYear} onChange={handleChange} />
            </div>
          </div>
          
          <Button variant="outline" onClick={() => setFormData(inputs)} className="mt-4 w-full">
            Reset to Baseline
          </Button>
        </Card>

        <Card className="flex flex-col items-center justify-center text-center py-12">
          <h2 className="text-xl font-bold text-white mb-6">Projected Footprint</h2>
          
          <div className="flex items-center gap-4 mb-8">
            <div className="text-right">
              <p className="text-sm text-slate-400">Current</p>
              <p className="text-2xl font-bold text-slate-300">{breakdown.total.toFixed(1)}t</p>
            </div>
            <div className="text-2xl text-slate-500">→</div>
            <div className="text-left">
              <p className="text-sm text-eco-400">Projected</p>
              <p className="text-4xl font-bold text-white">{simulatedBreakdown.total.toFixed(1)}t</p>
            </div>
          </div>

          <div className="w-full h-px bg-surface-border mb-8"></div>

          <h3 className="text-lg font-semibold text-slate-300 mb-2">Potential Savings</h3>
          {savedCo2 > 0 ? (
            <>
              <div className="text-5xl font-bold text-gradient-eco mb-4">
                -{savedCo2.toFixed(1)} <span className="text-2xl text-eco-500/50">tons/yr</span>
              </div>
              <p className="text-eco-400 mb-2">That's a {savedPercentage.toFixed(1)}% reduction!</p>
              <p className="text-slate-400">Equivalent to planting <strong className="text-white">{treeEquivalent} trees</strong>.</p>
            </>
          ) : savedCo2 < 0 ? (
            <>
              <div className="text-5xl font-bold text-red-500 mb-4">
                +{Math.abs(savedCo2).toFixed(1)} <span className="text-2xl text-red-500/50">tons/yr</span>
              </div>
              <p className="text-red-400">This would increase your footprint.</p>
            </>
          ) : (
            <>
              <div className="text-5xl font-bold text-slate-500 mb-4">
                0.0 <span className="text-2xl text-slate-500/50">tons/yr</span>
              </div>
              <p className="text-slate-400">Change sliders to see impact.</p>
            </>
          )}
        </Card>
      </div>
    </div>
  );
};
