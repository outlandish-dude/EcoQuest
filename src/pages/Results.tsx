import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useCarbonStore } from '../store/carbonStore';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { AlertTriangle, Award, CheckCircle, TrendingUp } from 'lucide-react';

export const Results = () => {
  const navigate = useNavigate();
  const { result, hasCompletedAssessment } = useCarbonStore();

  if (!hasCompletedAssessment || !result) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
        <h2 className="text-2xl font-bold text-white">No Assessment Data Found</h2>
        <p className="text-slate-400">Please complete the carbon assessment first.</p>
        <Button onClick={() => navigate('/assessment')}>Start Assessment</Button>
      </div>
    );
  }

  const { breakdown, sustainabilityScore, environmentalRisk, largestContributor } = result;

  const chartData = [
    { name: 'Transport', CO2: breakdown.transport },
    { name: 'Energy', CO2: breakdown.energy },
    { name: 'Food', CO2: breakdown.food },
    { name: 'Shopping', CO2: breakdown.shopping },
    { name: 'Waste', CO2: breakdown.waste },
    { name: 'Digital', CO2: breakdown.digital },
  ];

  // Dynamic Roadmap based on largest contributor
  const getRoadmap = () => {
    switch (largestContributor) {
      case 'transport':
        return [
          { week: 'Week 1', action: 'Switch 2 commutes to public transit', co2: '200 kg', savings: '$40', annualReduction: '0.2t' },
          { week: 'Week 2', action: 'Carpool with a colleague twice a week', co2: '150 kg', savings: '$30', annualReduction: '0.15t' },
          { week: 'Week 3', action: 'Combine all weekend errands into one trip', co2: '80 kg', savings: '$15', annualReduction: '0.08t' },
          { week: 'Week 4', action: 'Complete 3 daily transit challenges', co2: '100 kg', savings: '$20', annualReduction: '0.1t' },
        ];
      case 'energy':
        return [
          { week: 'Week 1', action: 'Reduce AC usage by 1 hour daily', co2: '180 kg', savings: '$35', annualReduction: '0.18t' },
          { week: 'Week 2', action: 'Turn off standby power/unplug idle electronics', co2: '120 kg', savings: '$25', annualReduction: '0.12t' },
          { week: 'Week 3', action: 'Switch to LED bulbs or wash clothes in cold water', co2: '90 kg', savings: '$18', annualReduction: '0.09t' },
          { week: 'Week 4', action: 'Complete 5 energy challenges', co2: '150 kg', savings: '$30', annualReduction: '0.15t' },
        ];
      case 'food':
        return [
          { week: 'Week 1', action: 'Have 2 meat-free days this week', co2: '250 kg', savings: '$50', annualReduction: '0.25t' },
          { week: 'Week 2', action: 'Cook at home instead of food delivery', co2: '120 kg', savings: '$45', annualReduction: '0.12t' },
          { week: 'Week 3', action: 'Plan meals to eliminate dairy/food waste', co2: '100 kg', savings: '$20', annualReduction: '0.1t' },
          { week: 'Week 4', action: 'Complete 4 food-centric daily challenges', co2: '150 kg', savings: '$35', annualReduction: '0.15t' },
        ];
      case 'shopping':
        return [
          { week: 'Week 1', action: 'Postpone all non-essential clothing purchases', co2: '240 kg', savings: '$80', annualReduction: '0.24t' },
          { week: 'Week 2', action: 'Buy from local thrift shops instead of online', co2: '180 kg', savings: '$60', annualReduction: '0.18t' },
          { week: 'Week 3', action: 'Avoid purchasing redundant gadgets/electronics', co2: '200 kg', savings: '$150', annualReduction: '0.2t' },
          { week: 'Week 4', action: 'Complete 3 shopping eco challenges', co2: '100 kg', savings: '$35', annualReduction: '0.1t' },
        ];
      default:
        return [
          { week: 'Week 1', action: 'Sort plastic waste and recycle regularly', co2: '100 kg', savings: '$15', annualReduction: '0.1t' },
          { week: 'Week 2', action: 'Use reusable bags & water bottles exclusively', co2: '80 kg', savings: '$25', annualReduction: '0.08t' },
          { week: 'Week 3', action: 'Reduce streaming/gaming screen time by 1 hr daily', co2: '50 kg', savings: '$10', annualReduction: '0.05t' },
          { week: 'Week 4', action: 'Complete 5 eco daily challenges', co2: '120 kg', savings: '$20', annualReduction: '0.12t' },
        ];
    }
  };

  const roadmap = getRoadmap();

  return (
    <div className="space-y-6 max-w-5xl mx-auto py-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-display font-bold text-white">Your Carbon Footprint Breakdown</h1>
          <p className="text-slate-400">Detailed overview of your carbon profile and optimization roadmap.</p>
        </div>
        <Button onClick={() => navigate('/dashboard')}>Go to Dashboard</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="flex flex-col items-center justify-center text-center p-6">
          <TrendingUp className="w-10 h-10 text-eco-500 mb-2" />
          <h3 className="text-slate-400 font-medium text-sm">Total Footprint</h3>
          <p className="text-3xl font-bold text-white mt-1">{breakdown.total} <span className="text-sm text-slate-500">t CO₂e/yr</span></p>
        </Card>

        <Card className="flex flex-col items-center justify-center text-center p-6">
          <Award className="w-10 h-10 text-sky-400 mb-2" />
          <h3 className="text-slate-400 font-medium text-sm">Sustainability Score</h3>
          <p className="text-3xl font-bold text-sky-400 mt-1">{sustainabilityScore} <span className="text-sm text-slate-500">/ 100</span></p>
        </Card>

        <Card className="flex flex-col items-center justify-center text-center p-6">
          <CheckCircle className="w-10 h-10 text-emerald-400 mb-2" />
          <h3 className="text-slate-400 font-medium text-sm">Environmental Risk</h3>
          <p className="text-2xl font-bold text-emerald-400 mt-1">{environmentalRisk}</p>
        </Card>

        <Card className="flex flex-col items-center justify-center text-center p-6 border-red-500/20 border">
          <AlertTriangle className="w-10 h-10 text-red-400 mb-2" />
          <h3 className="text-slate-400 font-medium text-sm">Largest Contributor</h3>
          <p className="text-xl font-bold text-red-400 mt-1 capitalize">{largestContributor}</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <h3 className="text-lg font-semibold text-white mb-4">Carbon Distribution (t CO₂e)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155' }} />
                <Bar dataKey="CO2" fill="#22c55e" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Global Comparisons</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm text-slate-400 mb-1">
                  <span>Your Footprint</span>
                  <span className="font-semibold text-white">{breakdown.total}t</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-eco-500" style={{ width: `${Math.min(100, (breakdown.total / 12) * 100)}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm text-slate-400 mb-1">
                  <span>Global Average</span>
                  <span>4.7t</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-slate-600" style={{ width: `${(4.7 / 12) * 100}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm text-slate-400 mb-1">
                  <span>National Average</span>
                  <span>1.9t</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-slate-600" style={{ width: `${(1.9 / 12) * 100}%` }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-surface-border text-sm text-slate-400">
            {breakdown.total > 4.7 ? (
              <p className="text-red-400">⚠️ You emit more than the average global citizen. Try simulator tools to find options.</p>
            ) : (
              <p className="text-eco-400">✓ Excellent work! Your emissions are below the global average.</p>
            )}
          </div>
        </Card>
      </div>

      <Card>
        <h3 className="text-lg font-semibold text-white mb-4">Personalized Action Roadmap</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-surface-border text-slate-400">
                <th className="py-2">Timeline</th>
                <th className="py-2">Habit Improvement Action</th>
                <th className="py-2">Potential CO₂ Saved</th>
                <th className="py-2">Money Saved</th>
                <th className="py-2">Annual Impact</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-border text-white">
              {roadmap.map((row, index) => (
                <tr key={index}>
                  <td className="py-3 font-semibold text-eco-400">{row.week}</td>
                  <td className="py-3">{row.action}</td>
                  <td className="py-3">{row.co2}</td>
                  <td className="py-3 text-emerald-400">{row.savings}</td>
                  <td className="py-3 text-sky-400 font-medium">-{row.annualReduction}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
