import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useCarbonStore } from '@/store/carbonStore';
import { useNavigate } from 'react-router-dom';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell, RadialBarChart, RadialBar, Legend
} from 'recharts';
import { BarChart3, TrendingDown, Globe, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const WEEKS = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8', 'W9', 'W10', 'W11', 'W12'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

function generateTrend(base: number): { name: string; value: number }[] {
  return MONTHS.map((m, i) => ({
    name: m,
    value: Math.max(0.5, base * (1 - i * 0.04) + (Math.random() - 0.5) * 0.3),
  }));
}

const GLOBAL_COMPARISONS = [
  { name: 'You', value: 0, color: '#22c55e' },
  { name: 'India avg', value: 1.9, color: '#0ea5e9' },
  { name: 'Global avg', value: 4.7, color: '#f59e0b' },
  { name: 'US avg', value: 14.5, color: '#ef4444' },
];

const TOOLTIP_STYLE = {
  contentStyle: { background: '#111b11', border: '1px solid #1f2e1f', borderRadius: '12px', color: '#e2e8f0', fontSize: '12px' },
  itemStyle: { color: '#e2e8f0' },
  labelStyle: { color: '#64748b' },
};

export default function Analytics() {
  const { breakdown, hasCompletedAssessment } = useCarbonStore();
  const navigate = useNavigate();
  const [period, setPeriod] = useState<'monthly' | 'weekly'>('monthly');

  if (!hasCompletedAssessment || !breakdown) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8 text-center">
        <BarChart3 className="w-16 h-16 text-eco-500/40 mb-6" />
        <h2 className="font-display font-bold text-3xl text-white mb-4">No data yet</h2>
        <p className="text-slate-400 mb-8">Complete your assessment to unlock analytics</p>
        <button onClick={() => navigate('/assessment')} className="btn-primary">
          Start Assessment <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  const trendData = generateTrend(breakdown.total);
  const comparisons = GLOBAL_COMPARISONS.map(c => c.name === 'You' ? { ...c, value: breakdown.total } : c);

  const categoryData = [
    { name: 'Transport', value: breakdown.transport, fill: '#3b82f6' },
    { name: 'Energy', value: breakdown.energy, fill: '#f59e0b' },
    { name: 'Food', value: breakdown.food, fill: '#22c55e' },
    { name: 'Shopping', value: breakdown.shopping, fill: '#a855f7' },
    { name: 'Lifestyle', value: breakdown.lifestyle, fill: '#ec4899' },
  ].filter(d => d.value > 0).sort((a, b) => b.value - a.value);

  const totalProjectedSaving = breakdown.total * 0.35;

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-3xl text-white mb-1">Analytics</h1>
          <p className="text-slate-400 text-sm">Visualize your carbon journey and track progress over time</p>
        </div>
        <div className="flex gap-2">
          {['monthly', 'weekly'].map(p => (
            <button
              key={p}
              onClick={() => setPeriod(p as any)}
              className={cn('px-3 py-1.5 rounded-lg text-xs font-medium transition-all border', period === p
                ? 'bg-eco-500/20 text-eco-400 border-eco-500/40'
                : 'text-slate-400 border-surface-border hover:text-white'
              )}
            >
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Key Metrics Row */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { label: 'Annual Footprint', value: `${breakdown.total}t`, sub: 'CO₂e', trend: '-4% from last month', color: 'text-eco-400' },
          { label: 'vs. Global Avg', value: `${((breakdown.total / 4.7) * 100).toFixed(0)}%`, sub: 'of global average', trend: `${breakdown.total < 4.7 ? 'Below' : 'Above'} average`, color: breakdown.total < 4.7 ? 'text-eco-400' : 'text-amber-400' },
          { label: 'Biggest Source', value: categoryData[0]?.name ?? 'N/A', sub: `${categoryData[0]?.value.toFixed(2)}t CO₂e`, trend: 'Highest impact category', color: 'text-amber-400' },
          { label: 'Reduction Potential', value: `-${totalProjectedSaving.toFixed(2)}t`, sub: 'achievable savings', trend: 'with lifestyle changes', color: 'text-sky-400' },
        ].map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="stat-card"
          >
            <div className="text-xs text-slate-500 uppercase tracking-wide">{m.label}</div>
            <div className={`font-display font-bold text-2xl ${m.color}`}>{m.value}</div>
            <div className="text-xs text-slate-500">{m.sub}</div>
            <div className="text-xs text-slate-600 flex items-center gap-1"><TrendingDown className="w-3 h-3" />{m.trend}</div>
          </motion.div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Trend Chart */}
        <div className="glass-card p-6">
          <h3 className="section-header text-lg mb-1">Footprint Trend</h3>
          <p className="section-sub text-xs mb-5">Estimated monthly CO₂e (tonnes)</p>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={trendData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
              <defs>
                <linearGradient id="ecoGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2e1f" />
              <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip {...TOOLTIP_STYLE} formatter={(v: number | string | readonly (string | number)[] | undefined) => [`${Number(v || 0).toFixed(2)}t`, 'CO₂e']} />
              <Area type="monotone" dataKey="value" stroke="#22c55e" strokeWidth={2} fill="url(#ecoGradient)" dot={false} activeDot={{ r: 4, fill: '#22c55e' }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Category Bar Chart */}
        <div className="glass-card p-6">
          <h3 className="section-header text-lg mb-1">Category Breakdown</h3>
          <p className="section-sub text-xs mb-5">Annual CO₂e per category (tonnes)</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={categoryData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }} barSize={32}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2e1f" vertical={false} />
              <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip {...TOOLTIP_STYLE} formatter={(v: number | string | readonly (string | number)[] | undefined) => [`${Number(v || 0).toFixed(2)}t`, 'CO₂e']} />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                {categoryData.map((entry, i) => (
                  <Cell key={i} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Global Comparison */}
        <div className="glass-card p-6">
          <h3 className="section-header text-lg mb-1">Global Comparison</h3>
          <p className="section-sub text-xs mb-5">Annual per-capita CO₂e (tonnes)</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={comparisons} layout="vertical" margin={{ top: 5, right: 40, left: 20, bottom: 0 }} barSize={24}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2e1f" horizontal={false} />
              <XAxis type="number" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip {...TOOLTIP_STYLE} formatter={(v: number | string | readonly (string | number)[] | undefined) => [`${Number(v || 0).toFixed(1)}t`, 'CO₂e/yr']} />
              <Bar dataKey="value" radius={[0, 6, 6, 0]}>
                {comparisons.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Reduction Opportunities */}
        <div className="glass-card p-6">
          <h3 className="section-header text-lg mb-1">Reduction Roadmap</h3>
          <p className="section-sub text-xs mb-5">Estimated CO₂e savings per action (tonnes/year)</p>
          <div className="space-y-3">
            {[
              { action: '🚇 Switch to public transport 3x/wk', saving: 1.2, color: '#3b82f6' },
              { action: '🥗 Go vegetarian', saving: 1.1, color: '#22c55e' },
              { action: '☀️ Install solar panels (50% renewable)', saving: 0.8, color: '#f59e0b' },
              { action: '✈️ Cut one long-haul flight', saving: 0.7, color: '#8b5cf6' },
              { action: '❄️ Set AC to 26°C (vs 22°C)', saving: 0.4, color: '#0ea5e9' },
            ].map((item) => (
              <div key={item.action} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300">{item.action}</span>
                  <span className="font-semibold" style={{ color: item.color }}>-{item.saving}t</span>
                </div>
                <div className="progress-bar">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: item.color }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${(item.saving / 1.5) * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
