import { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useUserStore, getLevelInfo } from '../store/userStore';
import { ShieldAlert } from 'lucide-react';

const ALL_BADGES = [
  { id: 'first_assessment', label: 'First Steps', description: 'Completed first carbon footprint assessment.', icon: '🌱' },
  { id: '100kg_saved', label: 'Carbon Savior', description: 'Saved over 100kg of carbon emissions.', icon: '🌍' },
  { id: 'transit_champ', label: 'Transit Hero', description: 'Completed a transit-focused eco challenge.', icon: '🚌' },
  { id: 'green_shopper', label: 'Green Shopper', description: 'Adopted zero waste shopping habits.', icon: '🛍️' },
  { id: 'low_carbon', label: 'Low Footprint', description: 'Maintain a footprint lower than 4.0t.', icon: '⚡' }
];

export const Profile = () => {
  const { user, setUser, badges } = useUserStore();
  const [username, setUsername] = useState(user?.username || '');

  const levelInfo = user ? getLevelInfo(user.xp) : { title: 'Guest' };

  const handleSave = () => {
    if (user) {
      setUser({ ...user, username });
    }
  };

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
        <ShieldAlert className="w-16 h-16 text-slate-500" />
        <h2 className="text-2xl font-bold text-white">Please log in to view your profile.</h2>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 py-6">
      <div>
        <h1 className="text-3xl font-display font-bold text-white mb-2">Profile & Settings</h1>
      </div>

      <Card>
        <div className="flex items-center gap-6 mb-8">
          <div className="w-24 h-24 rounded-full bg-surface-elevated border-2 border-eco-500 flex items-center justify-center text-3xl overflow-hidden">
            {user.avatarUrl ? (
              <img src={user.avatarUrl} alt={user.username} className="w-full h-full object-cover" />
            ) : (
              <span className="text-4xl">🌱</span>
            )}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">{user.username}</h2>
            <p className="text-eco-400 font-medium">{levelInfo.title}</p>
            <p className="text-slate-400 mt-1">Joined {new Date(user.createdAt).toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}</p>
          </div>
        </div>

        <div className="space-y-4 max-w-md">
          <Input label="Username" value={username} onChange={e => setUsername(e.target.value)} />
          <Input label="Email address" type="email" value={user.email} disabled />
          <Button className="mt-4" onClick={handleSave}>Save Changes</Button>
        </div>
      </Card>

      <Card>
        <h2 className="text-xl font-bold text-white mb-4">Your Badges</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ALL_BADGES.map((badge) => {
            const isEarned = badges.includes(badge.id);
            return (
              <div 
                key={badge.id} 
                className={`flex gap-3 bg-surface-elevated border p-4 rounded-xl items-center ${
                  isEarned ? 'border-amber-500/20 bg-amber-500/5' : 'border-surface-border opacity-40 grayscale'
                }`}
              >
                <div className="text-4xl">{badge.icon}</div>
                <div>
                  <p className="text-sm font-bold text-white flex items-center gap-1">
                    {badge.label} {isEarned && <span className="text-[10px] bg-amber-500/20 text-amber-400 px-1.5 py-0.5 rounded">Earned</span>}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">{badge.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
};
