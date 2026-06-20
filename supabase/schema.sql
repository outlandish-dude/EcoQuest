-- ==============================================================================
-- ECOQUEST: Complete Supabase Schema Definition
-- ==============================================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ──────────────────────────────────────────────────────────────────────────────
-- 1. USERS (Profiles)
-- ──────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    username TEXT UNIQUE NOT NULL,
    total_xp INTEGER DEFAULT 0,
    current_level INTEGER DEFAULT 1,
    avatar_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE users ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public profiles are viewable by everyone" ON users FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON users FOR UPDATE USING (auth.uid() = id);

-- ──────────────────────────────────────────────────────────────────────────────
-- 2. CARBON ASSESSMENTS
-- ──────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS carbon_assessments (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    transport_score FLOAT NOT NULL,
    energy_score FLOAT NOT NULL,
    food_score FLOAT NOT NULL,
    shopping_score FLOAT NOT NULL,
    lifestyle_score FLOAT NOT NULL,
    total_footprint_kg FLOAT NOT NULL,
    assessed_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE carbon_assessments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can read own assessments" ON carbon_assessments FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own assessments" ON carbon_assessments FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE INDEX IF NOT EXISTS idx_assessments_user ON carbon_assessments(user_id);

-- ──────────────────────────────────────────────────────────────────────────────
-- 3. DAILY CHALLENGES
-- ──────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS daily_challenges (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    category TEXT NOT NULL,
    xp_reward INTEGER DEFAULT 20,
    co2_saved_kg FLOAT DEFAULT 0,
    difficulty TEXT DEFAULT 'easy',
    icon TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE daily_challenges ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Challenges are viewable by everyone" ON daily_challenges FOR SELECT USING (true);

-- ──────────────────────────────────────────────────────────────────────────────
-- 4. CHALLENGE PROGRESS
-- ──────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS challenge_progress (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    challenge_id UUID REFERENCES daily_challenges(id) ON DELETE CASCADE,
    status TEXT DEFAULT 'active' CHECK (status IN ('active', 'completed', 'failed')),
    progress_value INTEGER DEFAULT 0,
    target_value INTEGER DEFAULT 1,
    started_at TIMESTAMPTZ DEFAULT NOW(),
    completed_at TIMESTAMPTZ,
    UNIQUE(user_id, challenge_id, DATE(started_at))
);

ALTER TABLE challenge_progress ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage own progress" ON challenge_progress FOR ALL USING (auth.uid() = user_id);
CREATE INDEX IF NOT EXISTS idx_progress_user ON challenge_progress(user_id);

-- ──────────────────────────────────────────────────────────────────────────────
-- 5. ACHIEVEMENTS
-- ──────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS achievements (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    badge_name TEXT NOT NULL,
    description TEXT,
    icon TEXT,
    awarded_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Achievements are viewable by everyone" ON achievements FOR SELECT USING (true);
CREATE POLICY "Users can manage own achievements" ON achievements FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE INDEX IF NOT EXISTS idx_achievements_user ON achievements(user_id);

-- ──────────────────────────────────────────────────────────────────────────────
-- 6. CARBON HISTORY
-- ──────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS carbon_history (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    record_date DATE NOT NULL DEFAULT CURRENT_DATE,
    daily_emissions_kg FLOAT DEFAULT 0,
    daily_savings_kg FLOAT DEFAULT 0,
    UNIQUE(user_id, record_date)
);

ALTER TABLE carbon_history ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage own history" ON carbon_history FOR ALL USING (auth.uid() = user_id);
CREATE INDEX IF NOT EXISTS idx_history_user_date ON carbon_history(user_id, record_date);

-- ──────────────────────────────────────────────────────────────────────────────
-- 7. LEADERBOARDS
-- ──────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS leaderboards (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    week_start DATE NOT NULL,
    xp_earned INTEGER DEFAULT 0,
    co2_saved FLOAT DEFAULT 0,
    rank INTEGER,
    UNIQUE(user_id, week_start)
);

ALTER TABLE leaderboards ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Leaderboards viewable by everyone" ON leaderboards FOR SELECT USING (true);
CREATE INDEX IF NOT EXISTS idx_leaderboards_week ON leaderboards(week_start);

-- ──────────────────────────────────────────────────────────────────────────────
-- 8. ECO WORLD STATE
-- ──────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS eco_world_state (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE UNIQUE,
    health_score FLOAT DEFAULT 100.0,
    tree_count INTEGER DEFAULT 5,
    water_purity FLOAT DEFAULT 100.0,
    animal_diversity INTEGER DEFAULT 1,
    last_updated TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE eco_world_state ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage own world state" ON eco_world_state FOR ALL USING (auth.uid() = user_id);

-- ──────────────────────────────────────────────────────────────────────────────
-- 9. NOTIFICATIONS
-- ──────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS notifications (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    type TEXT DEFAULT 'system',
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage own notifications" ON notifications FOR ALL USING (auth.uid() = user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_user ON notifications(user_id);

-- ==============================================================================
-- DEFAULT SEEDS
-- ==============================================================================
INSERT INTO daily_challenges (title, description, category, xp_reward, co2_saved_kg, icon, difficulty) VALUES
  ('Walk or Cycle', 'Skip your vehicle for one trip and walk or cycle instead', 'transport', 50, 0.3, '🚶', 'easy'),
  ('Plant-Based Meal', 'Replace one meat meal with a plant-based alternative', 'food', 40, 0.8, '🥗', 'easy'),
  ('Air-Dry Clothes', 'Skip the dryer and air-dry your laundry', 'energy', 25, 0.2, '👕', 'easy'),
  ('Buy Nothing', 'Avoid all non-essential purchases today', 'shopping', 60, 1.0, '🛑', 'medium'),
  ('Plant a Seed', 'Plant a seed, herb, or sapling', 'lifestyle', 80, 0.05, '🌱', 'medium')
ON CONFLICT DO NOTHING;
