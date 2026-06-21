import { useState, useEffect } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useCarbonStore } from '../store/carbonStore';
import { MarkdownMessage } from '../components/ui/MarkdownMessage';
import { ShieldAlert, Loader2, Sparkles } from 'lucide-react';
import { API_URL } from '../lib/api';

export const Auditor = () => {
  const { result, inputs, hasCompletedAssessment } = useCarbonStore();
  const [audit, setAudit] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const fetchAudit = async () => {
    if (!hasCompletedAssessment || !result) return;
    setIsLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/audit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          context: {
            inputs,
            breakdown: result.breakdown,
            largestContributor: result.largestContributor,
            sustainabilityScore: result.sustainabilityScore,
            environmentalRisk: result.environmentalRisk
          }
        })
      });
      const data = await response.json();
      if (response.ok) {
        setAudit(data.reply);
      } else {
        setAudit("Failed to generate audit. Please try again.");
      }
    } catch (e) {
      setAudit("Failed to connect to the audit service.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (hasCompletedAssessment && result) {
      fetchAudit();
    }
  }, [hasCompletedAssessment]);

  if (!hasCompletedAssessment || !result) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
        <ShieldAlert className="w-16 h-16 text-slate-500" />
        <div>
          <h2 className="text-2xl font-bold text-white">Assessment Required</h2>
          <p className="text-slate-400 max-w-sm mt-2">You need to complete your carbon assessment before the AI auditor can analyze your footprint.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto py-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-display font-bold text-white flex items-center gap-2">
            <Sparkles className="w-8 h-8 text-eco-400" /> AI Carbon Auditor
          </h1>
          <p className="text-slate-400">Personalized climate audit powered by Gemini AI, looking at your lifestyle patterns.</p>
        </div>
        <Button onClick={fetchAudit} disabled={isLoading}>
          {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Re-Run Audit'}
        </Button>
      </div>

      <Card glow className="p-8 min-h-[400px] flex flex-col justify-start">
        {isLoading ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4">
            <Loader2 className="w-12 h-12 text-eco-500 animate-spin" />
            <p className="text-slate-400 font-medium">Gemini is auditing your consumption patterns...</p>
          </div>
        ) : audit ? (
          <div className="prose prose-invert max-w-none text-slate-300">
            <MarkdownMessage content={audit} />
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center text-center text-slate-500">
            Click "Re-Run Audit" to start the process.
          </div>
        )}
      </Card>
    </div>
  );
};
