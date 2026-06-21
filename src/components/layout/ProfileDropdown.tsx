import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { UserCircle, Settings, LogOut, ChevronRight } from 'lucide-react';
import { useUserStore, getLevelInfo } from '../../store/userStore';
import { User as UserIcon } from 'lucide-react';

interface Props {
  open: boolean;
  onClose: () => void;
}

export const ProfileDropdown = ({ open, onClose }: Props) => {
  const { user, logout } = useUserStore();
  const navigate = useNavigate();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const levelInfo = user ? getLevelInfo(user.xp) : { title: 'Guest' };

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open, onClose]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open, onClose]);

  const go = (path: string) => {
    navigate(path);
    onClose();
  };

  const handleSignOut = () => {
    logout();
    onClose();
    navigate('/');
  };

  const menuItems = [
    {
      label: 'Profile',
      icon: <UserCircle className="w-4 h-4" />,
      onClick: () => go('/profile'),
    },
    {
      label: 'Settings',
      icon: <Settings className="w-4 h-4" />,
      onClick: () => go('/settings'),
    },
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={dropdownRef}
          initial={{ opacity: 0, y: -8, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.97 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          className="absolute right-0 top-full mt-2 w-64 bg-surface-card border border-surface-border rounded-2xl shadow-2xl z-50 overflow-hidden"
          role="menu"
          aria-label="Profile menu"
        >
          {/* User Info */}
          <div className="px-4 py-3.5 border-b border-surface-border flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-surface-elevated border border-surface-border flex items-center justify-center overflow-hidden shrink-0">
              {user?.avatarUrl ? (
                <img src={user.avatarUrl} alt={user.username} className="w-full h-full object-cover" />
              ) : (
                <UserIcon className="w-5 h-5 text-slate-400" />
              )}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white truncate">{user?.username || 'Guest'}</p>
              <p className="text-xs text-eco-400 truncate">{levelInfo.title}</p>
              {user?.email && (
                <p className="text-xs text-slate-500 truncate mt-0.5">{user.email}</p>
              )}
            </div>
          </div>

          {/* Menu Items */}
          <div className="py-1.5">
            {menuItems.map((item) => (
              <button
                key={item.label}
                onClick={item.onClick}
                role="menuitem"
                className="w-full flex items-center justify-between px-4 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-surface-elevated transition-colors duration-150"
              >
                <span className="flex items-center gap-2.5">
                  {item.icon}
                  {item.label}
                </span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
              </button>
            ))}
          </div>

          {/* Sign Out */}
          <div className="border-t border-surface-border py-1.5">
            <button
              onClick={handleSignOut}
              role="menuitem"
              className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors duration-150"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
