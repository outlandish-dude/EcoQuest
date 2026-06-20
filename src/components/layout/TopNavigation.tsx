import { Bell, Menu, User as UserIcon } from 'lucide-react';
import { Button } from '../ui/Button';
import { useUserStore, getLevelInfo } from '../../store/userStore';

export const TopNavigation = () => {
  const { user } = useUserStore();
  const levelInfo = user ? getLevelInfo(user.xp) : { title: 'Guest' };

  return (
    <header className="h-16 border-b border-surface-border bg-surface-card/80 backdrop-blur-md sticky top-0 z-40 flex items-center justify-between px-4 md:px-8">
      {/* Mobile Menu Button */}
      <div className="md:hidden">
        <Button variant="ghost" className="p-2 -ml-2">
          <Menu className="w-6 h-6" />
        </Button>
      </div>

      <div className="hidden md:flex flex-col">
        <h1 className="text-sm font-medium text-slate-400">Welcome back</h1>
        <p className="text-sm font-semibold text-white">Let's reduce some carbon today!</p>
      </div>

      <div className="flex items-center gap-4">
        <Button variant="ghost" className="relative p-2 rounded-full hidden md:flex">
          <Bell className="w-5 h-5 text-slate-400" />
          <span className="absolute top-1.5 right-2 w-2 h-2 bg-eco-500 rounded-full border-2 border-surface-card"></span>
        </Button>
        <div className="flex items-center gap-3 pl-4 border-l border-surface-border">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-white">{user?.username || 'Guest'}</p>
            <p className="text-xs text-eco-400">{levelInfo.title}</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-surface-elevated border border-surface-border flex items-center justify-center overflow-hidden">
            {user?.avatarUrl ? (
              <img src={user.avatarUrl} alt={user.username} className="w-full h-full object-cover" />
            ) : (
              <UserIcon className="w-5 h-5 text-slate-400" />
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
