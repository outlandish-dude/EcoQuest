/// <reference types="vite/client" />
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function getCurrentUser() {
  const { data: { user } } = await supabase.auth.getUser();
  return user;
}

export async function signInWithEmail(email: string, password: string) {
  return supabase.auth.signInWithPassword({ email, password });
}

export async function signInWithGoogle() {
  return supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: window.location.origin + '/dashboard',
    },
  });
}

export async function ensureProfileExists(user: any) {
  const { data: profile, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  if (error && (error.code === 'PGRST116' || error.message.includes('0 rows'))) {
    const metadata = user.user_metadata || {};
    const username = metadata.full_name || metadata.name || user.email?.split('@')[0] || 'Eco Warrior';
    const avatarUrl = metadata.avatar_url || '';
    
    const { data: newProfile, error: insertError } = await supabase
      .from('profiles')
      .insert({
        id: user.id,
        username,
        xp: 0,
        streak_days: 0,
        is_public: true,
        last_active: new Date().toISOString().split('T')[0],
        avatar_url: avatarUrl,
      })
      .select()
      .single();

    return { profile: newProfile, error: insertError };
  }

  return { profile, error };
}

export async function signUpWithEmail(email: string, password: string, username: string) {
  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) return { data, error };

  if (data.user) {
    await supabase.from('profiles').insert({
      id: data.user.id,
      username,
      xp: 0,
      streak_days: 0,
      is_public: true,
      last_active: new Date().toISOString().split('T')[0],
    });
  }
  return { data, error };
}

export async function signOut() {
  return supabase.auth.signOut();
}

export async function getProfile(userId: string) {
  return supabase.from('profiles').select('*').eq('id', userId).single();
}

export async function saveAssessment(userId: string, inputs: object, breakdown: object, total: number) {
  return supabase.from('assessments').insert({
    user_id: userId,
    raw_inputs: inputs,
    ...breakdown,
    total_co2: total,
  });
}

export async function getLatestAssessment(userId: string) {
  return supabase
    .from('assessments')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(1)
    .single();
}

export async function getAssessmentHistory(userId: string) {
  return supabase
    .from('assessments')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(12);
}

export async function completeChallenge(userId: string, challengeId: string, xpReward: number) {
  const { error } = await supabase.from('challenge_completions').insert({
    user_id: userId,
    challenge_id: challengeId,
  });

  if (!error) {
    await supabase.rpc('increment_xp', { user_id: userId, amount: xpReward });
  }

  return { error };
}

export async function getLeaderboard(limit = 20) {
  return supabase
    .from('profiles')
    .select('id, username, xp, streak_days, avatar_url')
    .eq('is_public', true)
    .order('xp', { ascending: false })
    .limit(limit);
}
