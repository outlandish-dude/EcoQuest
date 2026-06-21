import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Target, Flame, Award, TrendingDown, Info, X, CheckCheck } from 'lucide-react';
import { useNotificationStore, type NotificationType } from '../../store/notificationStore';

const typeIcon: Record<NotificationType, React.ReactNode> = {
  challenge: <Target className="w-4 h-4 text-eco-400" />,
  streak:    <Flame className="w-4 h-4 text-orange-400" />,
  badge:     <Award className="w-4 h-4 text-yellow-400" />,
  footprint: <TrendingDown className="w-4 h-4 text-sky-400" />,
  info:      <Info className="w-4 h-4 text-slate-400" />,
};

function timeAgo(iso: string): string {
  const diff = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

interface Props {
  open: boolean;
  onClose: () => void;
}

export const NotificationPanel = ({ open, onClose }: Props) => {
  const { notifications, markAllRead, clearAll, unreadCount } = useNotificationStore();
  const panelRef = useRef<HTMLDivElement>(null);
  const count = unreadCount();

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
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

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panelRef}
          initial={{ opacity: 0, y: -8, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.97 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          className="absolute right-0 top-full mt-2 w-80 sm:w-96 bg-surface-card border border-surface-border rounded-2xl shadow-2xl z-50 overflow-hidden"
          role="dialog"
          aria-label="Notifications"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-surface-border">
            <div className="flex items-center gap-2">
              <Bell className="w-4 h-4 text-eco-400" />
              <span className="font-semibold text-white text-sm">Notifications</span>
              {count > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-eco-500/20 text-eco-400 text-xs font-bold">
                  {count}
                </span>
              )}
            </div>
            <div className="flex items-center gap-1">
              {count > 0 && (
                <button
                  onClick={markAllRead}
                  className="p-1.5 rounded-lg hover:bg-surface-elevated transition-colors text-slate-400 hover:text-white"
                  title="Mark all as read"
                >
                  <CheckCheck className="w-4 h-4" />
                </button>
              )}
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg hover:bg-surface-elevated transition-colors text-slate-400 hover:text-white"
                title="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* List */}
          <div className="max-h-80 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="py-10 text-center text-slate-500 text-sm">
                <Bell className="w-8 h-8 mx-auto mb-2 opacity-30" />
                No notifications yet
              </div>
            ) : (
              notifications.map((n) => (
                <div
                  key={n.id}
                  className={`flex gap-3 px-4 py-3 border-b border-surface-border/50 last:border-0 transition-colors ${
                    !n.read ? 'bg-eco-500/5' : ''
                  }`}
                >
                  <div className="mt-0.5 shrink-0 w-7 h-7 rounded-lg bg-surface-elevated flex items-center justify-center">
                    {typeIcon[n.type]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium leading-snug ${!n.read ? 'text-white' : 'text-slate-300'}`}>
                      {n.title}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5 leading-relaxed line-clamp-2">
                      {n.message}
                    </p>
                    <p className="text-xs text-slate-600 mt-1">{timeAgo(n.timestamp)}</p>
                  </div>
                  {!n.read && (
                    <div className="mt-1.5 shrink-0 w-2 h-2 rounded-full bg-eco-500" />
                  )}
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {notifications.length > 0 && (
            <div className="px-4 py-2.5 border-t border-surface-border">
              <button
                onClick={clearAll}
                className="text-xs text-slate-500 hover:text-slate-300 transition-colors w-full text-center"
              >
                Clear all notifications
              </button>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
