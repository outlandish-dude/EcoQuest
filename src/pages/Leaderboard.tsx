import { Card } from '../components/ui/Card';
import { useUserStore, getLevelInfo } from '../store/userStore';
import { User } from 'lucide-react';

export const Leaderboard = () => {
  const { user } = useUserStore();
  const levelInfo = user ? getLevelInfo(user.xp) : null;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-display font-bold text-white mb-2">Global Leaderboard</h1>
        <p className="text-slate-400">See how you rank against other Eco Warriors this week.</p>
      </div>

      <Card className="p-0 overflow-hidden">
        <div className="divide-y divide-surface-border">
          {user ? (
            <div className="flex items-center p-4 bg-eco-500/5">
              <div className="w-8 text-center font-bold text-slate-400">#1</div>
              <div className="w-10 h-10 rounded-full bg-surface-elevated border border-surface-border ml-4 mr-4 flex items-center justify-center">
                <User className="w-5 h-5 text-eco-400" />
              </div>
              <div className="flex-1">
                <p className="text-white font-medium">{user.username}</p>
                <p className="text-sm text-slate-400">{levelInfo?.title}</p>
              </div>
              <div className="text-right">
                <p className="text-eco-400 font-bold">{user.xp} XP</p>
              </div>
            </div>
          ) : null}
          
          <div className="p-12 text-center text-slate-400">
            <p>More Eco Warriors will appear here as users join the platform.</p>
            {!user && <p className="mt-2 text-sm text-slate-500">Sign in to see your rank!</p>}
          </div>
        </div>
      </Card>
    </div>
  );
};
