import { useState, useRef, useEffect } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { MarkdownMessage } from '../components/ui/MarkdownMessage';
import { Bot, Send, User as UserIcon, Loader2 } from 'lucide-react';
import { useCarbonStore } from '../store/carbonStore';
import { useUserStore } from '../store/userStore';
import { useChallengeStore } from '../store/challengeStore';
import { API_URL } from '../lib/api';

interface Message {
  role: 'assistant' | 'user';
  text: string;
}

export const Coach = () => {
  const { breakdown, inputs, hasCompletedAssessment } = useCarbonStore();
  const { user } = useUserStore();
  const { completedIds, totalCo2Saved } = useChallengeStore();

  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'assistant', 
      text: hasCompletedAssessment 
        ? "Hi! I'm your EcoQuest AI coach. I've analyzed your footprint and I'm ready to help you reduce it. What would you like to focus on today?" 
        : "Hi! I'm your EcoQuest AI coach. Please complete your Carbon Assessment first so I can give you personalized advice!" 
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !hasCompletedAssessment) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage,
          context: {
            footprint: breakdown?.total,
            breakdown: breakdown,
            inputs: inputs,
            challengesCompleted: Array.from(completedIds).length,
            co2Saved: totalCo2Saved,
            streak: user?.streakDays || 0
          }
        })
      });

      const data = await response.json();

      if (response.ok) {
        setMessages(prev => [...prev, { role: 'assistant', text: data.reply }]);
      } else {
        setMessages(prev => [...prev, { role: 'assistant', text: "Sorry, I'm having trouble connecting right now." }]);
      }
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', text: "Sorry, an error occurred while reaching the AI service." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <div className="mb-4">
        <h1 className="text-3xl font-display font-bold text-white mb-2">AI Coach</h1>
        <p className="text-slate-400">Your personal guide to a greener lifestyle.</p>
      </div>

      <Card className="flex-1 flex flex-col p-0 overflow-hidden">
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'assistant' ? 'bg-eco-500/20 text-eco-400' : 'bg-surface-elevated text-slate-400'}`}>
                {msg.role === 'assistant' ? <Bot size={18} /> : <UserIcon size={18} />}
              </div>
              <div className={`px-4 py-3 rounded-2xl max-w-[80%] ${
                msg.role === 'user'
                  ? 'bg-eco-500 text-white rounded-tr-none whitespace-pre-wrap'
                  : 'bg-surface-elevated border border-surface-border rounded-tl-none'
              }`}>
                {msg.role === 'user' ? (
                  msg.text
                ) : (
                  <MarkdownMessage content={msg.text} />
                )}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 bg-eco-500/20 text-eco-400">
                <Loader2 className="w-4 h-4 animate-spin" />
              </div>
              <div className="px-4 py-3 rounded-2xl bg-surface-elevated text-slate-400 border border-surface-border rounded-tl-none">
                Thinking...
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <div className="p-4 border-t border-surface-border bg-surface-card">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <Input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={hasCompletedAssessment ? "Ask me for eco-friendly tips..." : "Complete assessment first!"} 
              className="flex-1"
              disabled={isLoading || !hasCompletedAssessment}
            />
            <Button type="submit" className="shrink-0 p-3" disabled={isLoading || !input.trim() || !hasCompletedAssessment}>
              <Send size={18} />
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
};
