import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useCarbonStore } from '../store/carbonStore';
import { useUserStore } from '../store/userStore';
import { useChallengeStore } from '../store/challengeStore';
import { useActivityStore } from '../store/activityStore';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { TrendingDown, Sparkles, AlertCircle, Award } from 'lucide-react';

const COLORS = ['#3b82f6', '#f59e0b', '#22c55e', '#a855f7', '#ec4899', '#14b8a6'];

export const Dashboard = () => {
  const navigate = useNavigate();
  const { result, hasCompletedAssessment, assessmentHistory } = useCarbonStore();
  const { user } = useUserStore();
  const { totalCo2Saved } = useChallengeStore();
  const { activities } = useActivityStore();

  if (!hasCompletedAssessment || !result) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
        <div className="w-24 h-24 bg-surface-elevated rounded-full flex items-center justify-center border-2 border-eco-500/30 text-4xl shadow-[0_0_30px_rgba(34,197,94,0.2)]">
          🌱
        </div>
        <div>
          <h2 className="text-3xl font-display font-bold text-white mb-2">Welcome to EcoQuest!</h2>
          <p className="text-slate-400 max-w-md mx-auto">To start your journey, we need to calculate your baseline carbon footprint. It only takes a minute.</p>
        </div>
        <Button onClick={() => navigate('/assessment')} size="lg" className="mt-4">Start Assessment</Button>
      </div>
    );
  }

  const { breakdown, largestContributor, sustainabilityScore, environmentalRisk } = result;

  const pieData = [
    { name: 'Transport', value: breakdown.transport },
    { name: 'Energy', value: breakdown.energy },
    { name: 'Food', value: breakdown.food },
    { name: 'Shopping', value: breakdown.shopping },
    { name: 'Waste', value: breakdown.waste },
    { name: 'Digital', value: breakdown.digital },
  ].filter(d => d.value > 0);

  // Before vs After (Phase 9)
  const initialFootprint = assessmentHistory.length > 0 ? assessmentHistory[0].result.breakdown.total : breakdown.total;
  const currentFootprint = breakdown.total;
  const savedViaChallenges = totalCo2Saved / 1000; // in tonnes
  const totalSaved = Math.max(0, (initialFootprint - currentFootprint) + savedViaChallenges);
  const reductionPercent = initialFootprint > 0 ? Math.min(100, Math.max(0, (totalSaved / initialFootprint) * 100)) : 0;
  const treeEquivalent = Math.max(0, Math.round((totalSaved * 1000) / 21.7));
  const moneySaved = Math.round(totalSaved * 250); // custom metric: $250 saved per ton of CO2 reduced

  // Dynamic Insights Engine (Phase 11)
  const generateInsights = () => {
    const list: string[] = [];
    const transportPct = Math.round((breakdown.transport / breakdown.total) * 100) || 0;
    const energyPct = Math.round((breakdown.energy / breakdown.total) * 100) || 0;

    if (transportPct > 40) {
      list.push(`Transport contributes ${transportPct}% of your emissions. Try consolidating commuting days.`);
    }
    if (energyPct > 35) {
      list.push(`Home energy makes up ${energyPct}% of your footprint. Reducing AC usage by 1 hour daily could save ~180kg CO₂ annually.`);
    }
    if (breakdown.food > 2.0) {
      list.push("Food emissions are elevated. Introducing one more vegetarian meal per week would shave 50kg CO₂.");
    }
    if (breakdown.shopping > 1.5) {
      list.push("Shopping and package delivery emissions are high. Sourcing products locally cuts shipping footprint by 20%.");
    }
    if (list.length === 0) {
      list.push("Your consumption is highly optimized! Complete more daily challenges to reach Net Zero.");
    }
    return list;
  };

  const insights = generateInsights();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-display font-bold text-white mb-2">Dashboard</h1>
          <p className="text-slate-400">Welcome to your carbon reduction headquarters.</p>
        </div>
        <Button variant="outline" onClick={() => navigate('/results')}>View Detailed Results</Button>
      </div>
      
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <h3 className="text-slate-400 font-medium mb-1">Total Footprint</h3>
          <p className="text-3xl font-bold text-white">{breakdown.total.toFixed(1)} <span className="text-lg text-slate-500">t CO₂e</span></p>
        </Card>
        <Card>
          <h3 className="text-slate-400 font-medium mb-1">Carbon Saved</h3>
          <p className="text-3xl font-bold text-eco-400">{totalCo2Saved.toFixed(1)} <span className="text-lg text-eco-500/50">kg</span></p>
        </Card>
        <Card>
          <h3 className="text-slate-400 font-medium mb-1">Current Streak</h3>
          <p className="text-3xl font-bold text-sky-400">{user?.streakDays || 0} <span className="text-lg text-sky-500/50">days</span></p>
        </Card>
      </div>

      {/* Phase 9 — Before vs After Analysis */}
      <Card className="border border-eco-500/20 bg-eco-500/5">
        <div className="flex items-center gap-2 mb-4 text-eco-400">
          <TrendingDown className="w-5 h-5" />
          <h3 className="text-lg font-semibold font-display">Before vs After Comparison</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
          <div className="p-3 bg-surface-elevated rounded-xl border border-surface-border">
            <p className="text-xs text-slate-500">Initial Footprint</p>
            <p className="text-lg font-bold text-white">{initialFootprint.toFixed(1)}t</p>
          </div>
          <div className="p-3 bg-surface-elevated rounded-xl border border-surface-border">
            <p className="text-xs text-slate-500">Current Footprint</p>
            <p className="text-lg font-bold text-white">{currentFootprint.toFixed(1)}t</p>
          </div>
          <div className="p-3 bg-surface-elevated rounded-xl border border-surface-border">
            <p className="text-xs text-slate-500">Reduction</p>
            <p className="text-lg font-bold text-eco-400">-{reductionPercent.toFixed(1)}%</p>
          </div>
          <div className="p-3 bg-surface-elevated rounded-xl border border-surface-border">
            <p className="text-xs text-slate-500">Trees Equivalent</p>
            <p className="text-lg font-bold text-sky-400">{treeEquivalent} trees</p>
          </div>
          <div className="p-3 bg-surface-elevated rounded-xl border border-surface-border col-span-2 md:col-span-1">
            <p className="text-xs text-slate-500">Money Saved</p>
            <p className="text-lg font-bold text-emerald-400">${moneySaved}</p>
          </div>
        </div>
      </Card>

      {/* Main Charts & Activity grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="min-h-[300px] flex flex-col">
          <h3 className="text-lg font-semibold text-white mb-4">Emissions Breakdown</h3>
          <div className="flex-1 flex items-center justify-center min-h-[200px]">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ background: '#111b11', border: '1px solid #1f2e1f', borderRadius: '12px', color: '#e2e8f0' }}
                  itemStyle={{ color: '#e2e8f0' }}
                  formatter={(value: number | string | readonly (string | number)[] | undefined) => [`${Number(value || 0).toFixed(2)} t`, 'CO₂e']}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap gap-4 mt-4 justify-center">
             {pieData.map((entry, index) => (
               <div key={entry.name} className="flex items-center gap-2 text-sm text-slate-400">
                 <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                 {entry.name}
               </div>
             ))}
          </div>
        </Card>

        {/* Phase 11 — Dynamic Insights Engine Card */}
        <Card className="flex flex-col">
          <div className="flex items-center gap-2 text-sky-400 mb-4">
            <Sparkles className="w-5 h-5" />
            <h3 className="text-lg font-semibold">Eco Insights</h3>
          </div>
          <div className="space-y-4 flex-1">
            {insights.map((insight, idx) => (
              <div key={idx} className="flex gap-3 bg-surface-elevated p-3 rounded-xl border border-surface-border text-sm text-slate-300">
                <AlertCircle className="w-5 h-5 text-eco-400 shrink-0 mt-0.5" />
                <p>{insight}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card className="min-h-[300px]">
          <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
          {activities.length === 0 ? (
            <div className="flex items-center justify-center h-48 border border-surface-border border-dashed rounded-xl">
              <span className="text-slate-500">No recent activity. Start a challenge!</span>
            </div>
          ) : (
            <div className="flex flex-col gap-4 max-h-[300px] overflow-y-auto pr-2">
              {activities.slice(0, 5).map((activity) => (
                <div key={activity.id} className="flex items-center gap-3 bg-surface-elevated p-3 rounded-xl border border-surface-border">
                  <div className="w-10 h-10 shrink-0 rounded-full bg-eco-500/10 border border-eco-500/20 flex items-center justify-center text-xl">
                    {activity.icon}
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">{activity.title}</p>
                    <p className="text-xs text-slate-400">{activity.detail}</p>
                  </div>
                  <div className="ml-auto text-xs text-slate-500">
                    {new Date(activity.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};
