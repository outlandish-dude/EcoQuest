import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Globe2, Target, Award, UserCircle, Bot, SlidersHorizontal, LogOut, Leaf, Sparkles, Clock, Settings as SettingsIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { useUserStore } from '../../store/userStore';

const navItems = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Twin World', path: '/world', icon: Globe2 },
  { name: 'Impact Simulator', path: '/simulator', icon: SlidersHorizontal },
  { name: 'AI Coach', path: '/coach', icon: Bot },
  { name: 'AI Auditor', path: '/auditor', icon: Sparkles },
  { name: 'Daily Challenges', path: '/challenges', icon: Target },
  { name: 'What-If future', path: '/what-if', icon: Globe2 },
  { name: 'Timeline', path: '/timeline', icon: Clock },
  { name: 'Leaderboard', path: '/leaderboard', icon: Award },
  { name: 'Profile', path: '/profile', icon: UserCircle },
  { name: 'Settings', path: '/settings', icon: SettingsIcon },
];

export const Sidebar = () => {
  const { logout } = useUserStore();
  const navigate = useNavigate();

  const handleSignOut = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="h-full flex flex-col p-4">
      <div className="flex items-center gap-2 px-2 mb-8 mt-2">
        <div className="p-2 bg-eco-500/10 rounded-xl">
          <Leaf className="w-6 h-6 text-eco-500" />
        </div>
        <span className="font-display font-bold text-xl tracking-tight text-white">ECOQUEST</span>
      </div>

      <nav className="flex-1 flex flex-col gap-2 overflow-y-auto pr-1">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) => 
              cn(
                isActive ? 'sidebar-item-active' : 'sidebar-item',
                'relative group'
              )
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-eco-500/10 border border-eco-500/20 rounded-xl"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <item.icon className={cn("w-5 h-5 relative z-10", isActive ? "text-eco-400" : "text-slate-400 group-hover:text-white transition-colors")} />
                <span className="relative z-10 font-medium">{item.name}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto pt-4 border-t border-surface-border shrink-0">
        <button onClick={handleSignOut} className="sidebar-item hover:text-red-400 hover:bg-red-500/10 w-full text-left transition-colors">
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Sign Out</span>
        </button>
      </div>
    </div>
  );
};
