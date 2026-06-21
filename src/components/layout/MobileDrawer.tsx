import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Globe2, Target, Award, UserCircle, Bot, SlidersHorizontal,
  LogOut, Leaf, Sparkles, Clock, Settings as SettingsIcon, X,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUserStore, getLevelInfo } from '../../store/userStore';
import { User as UserIcon } from 'lucide-react';

const navItems = [
  { name: 'Dashboard',       path: '/dashboard',  icon: LayoutDashboard },
  { name: 'Twin World',      path: '/world',       icon: Globe2 },
  { name: 'Impact Simulator',path: '/simulator',   icon: SlidersHorizontal },
  { name: 'AI Coach',        path: '/coach',       icon: Bot },
  { name: 'AI Auditor',      path: '/auditor',     icon: Sparkles },
  { name: 'Daily Challenges',path: '/challenges',  icon: Target },
  { name: 'What-If Future',  path: '/what-if',     icon: Globe2 },
  { name: 'Timeline',        path: '/timeline',    icon: Clock },
  { name: 'Leaderboard',     path: '/leaderboard', icon: Award },
  { name: 'Profile',         path: '/profile',     icon: UserCircle },
  { name: 'Settings',        path: '/settings',    icon: SettingsIcon },
];

interface Props {
  open: boolean;
  onClose: () => void;
}

export const MobileDrawer = ({ open, onClose }: Props) => {
  const { user, logout } = useUserStore();
  const navigate = useNavigate();
  const levelInfo = user ? getLevelInfo(user.xp) : { title: 'Guest' };

  // Prevent body scroll when drawer is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open, onClose]);

  const handleSignOut = () => {
    logout();
    onClose();
    navigate('/');
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Drawer Panel */}
          <motion.aside
            key="drawer-panel"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 35 }}
            className="fixed inset-y-0 left-0 w-72 max-w-[85vw] bg-surface-card border-r border-surface-border z-50 md:hidden flex flex-col"
            role="navigation"
            aria-label="Mobile navigation"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-4 border-b border-surface-border">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-eco-500/10 rounded-xl">
                  <Leaf className="w-5 h-5 text-eco-500" />
                </div>
                <span className="font-display font-bold text-xl tracking-tight text-white">ECOQUEST</span>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-surface-elevated transition-colors"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* User Info */}
            {user && (
              <div className="flex items-center gap-3 px-4 py-3 border-b border-surface-border bg-surface-elevated/50">
                <div className="w-9 h-9 rounded-full bg-surface-elevated border border-surface-border flex items-center justify-center overflow-hidden shrink-0">
                  {user.avatarUrl ? (
                    <img src={user.avatarUrl} alt={user.username} className="w-full h-full object-cover" />
                  ) : (
                    <UserIcon className="w-4 h-4 text-slate-400" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white truncate">{user.username}</p>
                  <p className="text-xs text-eco-400">{levelInfo.title}</p>
                </div>
              </div>
            )}

            {/* Nav Items */}
            <nav className="flex-1 overflow-y-auto px-3 py-3 flex flex-col gap-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150',
                      isActive
                        ? 'bg-eco-500/10 border border-eco-500/20 text-eco-400'
                        : 'text-slate-400 hover:text-white hover:bg-surface-elevated'
                    )
                  }
                >
                  <item.icon className="w-4 h-4 shrink-0" />
                  {item.name}
                </NavLink>
              ))}
            </nav>

            {/* Sign Out */}
            <div className="px-3 py-3 border-t border-surface-border">
              <button
                onClick={handleSignOut}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all duration-150 w-full"
              >
                <LogOut className="w-4 h-4 shrink-0" />
                Sign Out
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
