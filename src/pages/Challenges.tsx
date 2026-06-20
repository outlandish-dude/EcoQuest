import { useEffect } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useChallengeStore } from '../store/challengeStore';
import { useUserStore } from '../store/userStore';
import { useActivityStore } from '../store/activityStore';
import { useCarbonStore } from '../store/carbonStore';
import confetti from 'canvas-confetti';

export const Challenges = () => {
  const { initChallenges, getTodaysChallenges, completeChallenge, totalCo2Saved } = useChallengeStore();
  const { addXP, incrementStreak, user, unlockBadge, badges } = useUserStore();
  const { logActivity } = useActivityStore();
  const { result } = useCarbonStore();

  useEffect(() => {
    initChallenges();
  }, [initChallenges]);

  const challenges = getTodaysChallenges();

  const handleComplete = (id: string, title: string, icon: string) => {
    const { xpEarned, co2Saved } = completeChallenge(id);
    if (xpEarned > 0) {
      addXP(xpEarned);
      incrementStreak();

      // Check Achievements (Phase 5)
      const nextTotalSaved = totalCo2Saved + co2Saved;
      if (nextTotalSaved >= 100 && !badges.includes('100kg_saved')) {
        unlockBadge('100kg_saved');
        logActivity({
          type: 'badge_earned',
          title: 'Achievement Unlocked: 100kg CO₂ Saved',
          detail: 'Saved over 100kg of CO₂ through daily challenges!',
          icon: '🏆'
        });
      }
      if (id === 'ch5' && !badges.includes('transit_champ')) {
        unlockBadge('transit_champ');
        logActivity({
          type: 'badge_earned',
          title: 'Achievement Unlocked: Public Transport Champion',
          detail: 'Completed a transit-focused challenge!',
          icon: '🏆'
        });
      }
      if ((id === 'ch2' || id === 'ch9') && !badges.includes('green_shopper')) {
        unlockBadge('green_shopper');
        logActivity({
          type: 'badge_earned',
          title: 'Achievement Unlocked: Green Shopper',
          detail: 'Opted for sustainable shopping habits!',
          icon: '🏆'
        });
      }
      if (result && result.breakdown.total < 4.0 && !badges.includes('low_carbon')) {
        unlockBadge('low_carbon');
      }

      logActivity({
        type: 'challenge_completed',
        title: `Completed: ${title}`,
        detail: `Earned ${xpEarned} XP and saved ${co2Saved}kg CO₂`,
        icon
      });

      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#22c55e', '#3b82f6', '#f59e0b']
      });
    }
  };

  const completedCount = challenges.filter(c => c.completed).length;

  return (
    <div className="space-y-6">
      <div className="mb-4">
        <h1 className="text-3xl font-display font-bold text-white mb-2">Daily Challenges</h1>
        <p className="text-slate-400">Smart challenges tailored to help reduce your highest emissions categories.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="bg-surface-elevated border-eco-500/30">
          <h3 className="text-slate-400 font-medium mb-1">Today's Progress</h3>
          <p className="text-3xl font-bold text-white">{completedCount} <span className="text-lg text-slate-500">/ 4</span></p>
        </Card>
        <Card>
          <h3 className="text-slate-400 font-medium mb-1">Total CO₂ Saved</h3>
          <p className="text-3xl font-bold text-eco-400">{totalCo2Saved.toFixed(1)} <span className="text-lg text-eco-500/50">kg</span></p>
        </Card>
        <Card>
          <h3 className="text-slate-400 font-medium mb-1">Current Streak</h3>
          <p className="text-3xl font-bold text-sky-400">{user?.streakDays || 0} <span className="text-lg text-sky-500/50">days</span></p>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {challenges.map((challenge) => (
          <Card key={challenge.id} className={`flex flex-col ${challenge.completed ? 'opacity-60 grayscale-[0.5]' : ''}`}>
            <div className="flex justify-between items-start mb-4">
              <span className="text-4xl">{challenge.icon}</span>
              <span className="bg-eco-500/10 text-eco-400 px-3 py-1 rounded-full text-sm font-medium border border-eco-500/20">
                +{challenge.xpReward} XP
              </span>
            </div>
            <h3 className="text-lg font-bold text-white mb-2">{challenge.title}</h3>
            <p className="text-slate-400 text-sm mb-4">{challenge.description}</p>
            <p className="text-eco-500 text-sm mb-6 flex-1 font-medium">Saves ~{challenge.co2SavedKg} kg CO₂</p>
            <Button 
              className="w-full" 
              variant={challenge.completed ? "outline" : "secondary"}
              disabled={challenge.completed}
              onClick={() => handleComplete(challenge.id, challenge.title, challenge.icon)}
            >
              {challenge.completed ? 'Completed ✓' : 'Complete Challenge'}
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
};
