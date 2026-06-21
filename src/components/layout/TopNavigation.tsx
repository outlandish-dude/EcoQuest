import { useState, useRef } from 'react';
import { Bell, Menu, User as UserIcon } from 'lucide-react';
import { Button } from '../ui/Button';
import { useUserStore, getLevelInfo } from '../../store/userStore';
import { useNotificationStore } from '../../store/notificationStore';
import { NotificationPanel } from './NotificationPanel';
import { ProfileDropdown } from './ProfileDropdown';

interface Props {
  onMenuOpen: () => void;
}

export const TopNavigation = ({ onMenuOpen }: Props) => {
  const { user } = useUserStore();
  const { unreadCount } = useNotificationStore();
  const levelInfo = user ? getLevelInfo(user.xp) : { title: 'Guest' };

  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const bellRef = useRef<HTMLDivElement>(null);
  const avatarRef = useRef<HTMLDivElement>(null);

  const unread = unreadCount();

  return (
    <header className="h-16 border-b border-surface-border bg-surface-card/80 backdrop-blur-md sticky top-0 z-40 flex items-center justify-between px-4 md:px-8">
      {/* Mobile hamburger */}
      <div className="md:hidden">
        <Button
          variant="ghost"
          className="p-2 -ml-2"
          onClick={onMenuOpen}
          aria-label="Open menu"
          id="mobile-menu-button"
        >
          <Menu className="w-6 h-6" />
        </Button>
      </div>

      {/* Desktop greeting */}
      <div className="hidden md:flex flex-col">
        <h1 className="text-sm font-medium text-slate-400">Welcome back</h1>
        <p className="text-sm font-semibold text-white">
          {user ? `Hello, ${user.username}! 🌿` : "Let's reduce some carbon today!"}
        </p>
      </div>

      {/* Right side actions */}
      <div className="flex items-center gap-2 md:gap-4 ml-auto md:ml-0">
        {/* Bell / Notification button — desktop only */}
        <div ref={bellRef} className="relative hidden md:block">
          <Button
            variant="ghost"
            className="relative p-2 rounded-full"
            onClick={() => {
              setNotifOpen((o) => !o);
              setProfileOpen(false);
            }}
            aria-label="Notifications"
            aria-expanded={notifOpen}
            id="notification-button"
          >
            <Bell className="w-5 h-5 text-slate-400" />
            {unread > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-eco-500 rounded-full border-2 border-surface-card animate-pulse" />
            )}
          </Button>

          <NotificationPanel
            open={notifOpen}
            onClose={() => setNotifOpen(false)}
          />
        </div>

        {/* Avatar / Profile */}
        <div className="flex items-center gap-3 pl-2 md:pl-4 border-l border-surface-border">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-white">{user?.username || 'Guest'}</p>
            <p className="text-xs text-eco-400">{levelInfo.title}</p>
          </div>

          {/* Clickable avatar with dropdown */}
          <div ref={avatarRef} className="relative">
            <button
              onClick={() => {
                setProfileOpen((o) => !o);
                setNotifOpen(false);
              }}
              className="w-10 h-10 rounded-full bg-surface-elevated border border-surface-border flex items-center justify-center overflow-hidden hover:border-eco-500/50 hover:ring-2 hover:ring-eco-500/20 transition-all duration-200 cursor-pointer"
              aria-label="Profile menu"
              aria-expanded={profileOpen}
              id="avatar-button"
            >
              {user?.avatarUrl ? (
                <img src={user.avatarUrl} alt={user.username} className="w-full h-full object-cover" />
              ) : (
                <UserIcon className="w-5 h-5 text-slate-400" />
              )}
            </button>

            <ProfileDropdown
              open={profileOpen}
              onClose={() => setProfileOpen(false)}
            />
          </div>
        </div>
      </div>
    </header>
  );
};
