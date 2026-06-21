import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import { AppLayout } from './components/layout/AppLayout';
import { PublicLayout } from './components/layout/PublicLayout';

// Pages
import { Landing } from './pages/Landing';
import { Auth } from './pages/Auth';
import { Dashboard } from './pages/Dashboard';
import { Assessment } from './pages/Assessment';
import Island from './pages/Island';
import { Simulator } from './pages/Simulator';
import { Coach } from './pages/Coach';
import { Challenges } from './pages/Challenges';
import { Leaderboard } from './pages/Leaderboard';
import { Profile } from './pages/Profile';
import { Results } from './pages/Results';
import { Settings } from './pages/Settings';
import { Timeline } from './pages/Timeline';
import { Auditor } from './pages/Auditor';
import { WhatIf } from './pages/WhatIf';

import { useUserStore } from './store/userStore';
import { supabase, ensureProfileExists } from './lib/supabase';
import type { User } from './types/user';

export default function App() {
  const { isAuthenticated, setUser } = useUserStore();

  useEffect(() => {
    // Initial session check
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        syncProfile(session.user);
      }
    });

    // Listen for auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        await syncProfile(session.user);
      } else {
        setUser(null);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const syncProfile = async (supabaseUser: import('@supabase/supabase-js').User) => {
    const { profile, error } = await ensureProfileExists(supabaseUser);
    if (!error && profile) {
      const mappedUser: User = {
        id: supabaseUser.id,
        email: supabaseUser.email || '',
        username: profile.username || 'Eco Warrior',
        avatarUrl: profile.avatar_url || '',
        xp: profile.xp || 0,
        streakDays: profile.streak_days || 0,
        lastActive: profile.last_active || new Date().toISOString(),
        isPublic: profile.is_public ?? true,
        createdAt: profile.created_at || supabaseUser.created_at,
      };
      setUser(mappedUser);
    }
  };

  return (
    <BrowserRouter>
      <AnimatePresence mode="wait">
        <Routes>
          {/* Public Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Landing />} />
            <Route path="/auth" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Auth />} />
          </Route>

          {/* Protected Routes */}
          <Route element={isAuthenticated ? <AppLayout /> : <Navigate to="/auth" replace />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/assessment" element={<Assessment />} />
            <Route path="/world" element={<Island />} />
            <Route path="/simulator" element={<Simulator />} />
            <Route path="/coach" element={<Coach />} />
            <Route path="/challenges" element={<Challenges />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/results" element={<Results />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/timeline" element={<Timeline />} />
            <Route path="/auditor" element={<Auditor />} />
            <Route path="/what-if" element={<WhatIf />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    </BrowserRouter>
  );
}
