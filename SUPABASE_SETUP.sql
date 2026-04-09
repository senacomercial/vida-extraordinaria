-- Vida Extraordinária - Supabase Schema Setup
-- Run this SQL in Supabase SQL Editor to create all tables

-- 1. Users table
CREATE TABLE users (
  id uuid PRIMARY KEY,
  email text NOT NULL UNIQUE,
  name text NOT NULL,
  current_identity text,
  future_identity text,
  target_areas text[] DEFAULT '{}',
  affirmations text[] DEFAULT '{}',
  manifesto text,
  coins_total integer DEFAULT 0,
  avatar_url text,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- 2. Habits table (master definitions)
CREATE TABLE habits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name text NOT NULL,
  icon text DEFAULT 'CheckCircle2',
  category text NOT NULL,
  ritual_block text NOT NULL CHECK (ritual_block IN ('morning', 'afternoon', 'evening', 'sleep')),
  coins_reward integer DEFAULT 10,
  type text DEFAULT 'standard' CHECK (type IN ('standard', 'reading', 'meditation', 'english', 'workout', 'custom')),
  is_active boolean DEFAULT true,
  custom_metadata jsonb,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- 3. Habit completions table (activity log)
CREATE TABLE habit_completions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  habit_id uuid NOT NULL REFERENCES habits(id) ON DELETE CASCADE,
  date date NOT NULL,
  completed_at timestamp with time zone DEFAULT now(),
  streak_count integer DEFAULT 1,
  coins_earned integer DEFAULT 10,
  created_at timestamp with time zone DEFAULT now()
);

-- 4. Vices table (master definitions)
CREATE TABLE vices (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name text NOT NULL,
  icon text DEFAULT 'AlertCircle',
  coins_cost integer DEFAULT 10,
  frequency_tracking boolean DEFAULT true,
  is_active boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- 5. Vice logs table (consumption tracking)
CREATE TABLE vice_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  vice_id uuid NOT NULL REFERENCES vices(id) ON DELETE CASCADE,
  date date NOT NULL,
  consumed_at timestamp with time zone DEFAULT now(),
  abstinence_streak integer DEFAULT 0,
  created_at timestamp with time zone DEFAULT now()
);

-- 6. Coins transactions table
CREATE TABLE coins_transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  amount integer NOT NULL,
  type text NOT NULL CHECK (type IN ('earned', 'spent')),
  source text DEFAULT 'other' CHECK (source IN ('habit', 'reward', 'bonus', 'other')),
  source_id uuid,
  description text,
  created_at timestamp with time zone DEFAULT now()
);

-- 7. Rewards table
CREATE TABLE rewards (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name text NOT NULL,
  icon text DEFAULT 'Gift',
  coins_cost integer NOT NULL,
  description text,
  category text DEFAULT 'experience',
  stock integer,
  is_custom boolean DEFAULT false,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- 8. Reward redemptions table
CREATE TABLE reward_redemptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reward_id uuid NOT NULL REFERENCES rewards(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  coins_spent integer NOT NULL,
  redeemed_at timestamp with time zone DEFAULT now()
);

-- 9. Journal entries table
CREATE TABLE journal_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  date date NOT NULL,
  gratitudes text[] DEFAULT '{}',
  mood integer CHECK (mood >= 1 AND mood <= 5),
  reflection text,
  coins_earned integer DEFAULT 15,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- 10. AI Mentor logs table
CREATE TABLE ai_mentor_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type text NOT NULL CHECK (type IN ('daily', 'weekly', 'chat')),
  prompt text NOT NULL,
  response text NOT NULL,
  tokens_used integer DEFAULT 0,
  created_at timestamp with time zone DEFAULT now()
);

-- Create indexes for performance
CREATE INDEX idx_habits_user_id ON habits(user_id);
CREATE INDEX idx_habits_active ON habits(is_active);
CREATE INDEX idx_habit_completions_habit_id ON habit_completions(habit_id);
CREATE INDEX idx_habit_completions_date ON habit_completions(date);
CREATE INDEX idx_vices_user_id ON vices(user_id);
CREATE INDEX idx_vice_logs_vice_id ON vice_logs(vice_id);
CREATE INDEX idx_coins_transactions_user_id ON coins_transactions(user_id);
CREATE INDEX idx_rewards_user_id ON rewards(user_id);
CREATE INDEX idx_journal_entries_user_id ON journal_entries(user_id);
CREATE INDEX idx_journal_entries_date ON journal_entries(date);
CREATE INDEX idx_mentor_logs_user_id ON ai_mentor_logs(user_id);

-- Add RLS (Row Level Security) policies
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE habits ENABLE ROW LEVEL SECURITY;
ALTER TABLE habit_completions ENABLE ROW LEVEL SECURITY;
ALTER TABLE vices ENABLE ROW LEVEL SECURITY;
ALTER TABLE vice_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE coins_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE rewards ENABLE ROW LEVEL SECURITY;
ALTER TABLE reward_redemptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE journal_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_mentor_logs ENABLE ROW LEVEL SECURITY;

-- RLS Policies (users can only access their own data)
CREATE POLICY "Users can view their own profile"
  ON users FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON users FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can view their own habits"
  ON habits FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own habits"
  ON habits FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own habits"
  ON habits FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own habits"
  ON habits FOR DELETE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can view their habit completions"
  ON habit_completions FOR SELECT
  USING (habit_id IN (SELECT id FROM habits WHERE user_id = auth.uid()));

CREATE POLICY "Users can create habit completions"
  ON habit_completions FOR INSERT
  WITH CHECK (habit_id IN (SELECT id FROM habits WHERE user_id = auth.uid()));

CREATE POLICY "Users can view their vices"
  ON vices FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own vices"
  ON vices FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own vices"
  ON vices FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own vices"
  ON vices FOR DELETE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can view their vice logs"
  ON vice_logs FOR SELECT
  USING (vice_id IN (SELECT id FROM vices WHERE user_id = auth.uid()));

CREATE POLICY "Users can create vice logs"
  ON vice_logs FOR INSERT
  WITH CHECK (vice_id IN (SELECT id FROM vices WHERE user_id = auth.uid()));

CREATE POLICY "Users can view their coin transactions"
  ON coins_transactions FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can view their rewards"
  ON rewards FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own rewards"
  ON rewards FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own rewards"
  ON rewards FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own rewards"
  ON rewards FOR DELETE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can view their redemptions"
  ON reward_redemptions FOR SELECT
  USING (user_id = auth.uid());

CREATE POLICY "Users can create redemptions"
  ON reward_redemptions FOR INSERT
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can view their journal"
  ON journal_entries FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own journal"
  ON journal_entries FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own journal"
  ON journal_entries FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own journal"
  ON journal_entries FOR DELETE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can view their mentor logs"
  ON ai_mentor_logs FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create mentor logs"
  ON ai_mentor_logs FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- 11. Planning Horizons table
CREATE TABLE planning_horizons (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  period text NOT NULL CHECK (period IN ('12m', '3m', '1m')),
  goals text[] DEFAULT '{}',
  key_results text[] DEFAULT '{}',
  health_score integer,
  finance_score integer,
  mind_score integer,
  relationships_score integer,
  career_score integer,
  spirituality_score integer,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  UNIQUE(user_id, period)
);

-- 12. Financial Strategy table
CREATE TABLE financial_strategy (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  current_patrimony numeric DEFAULT 0,
  monthly_income numeric DEFAULT 0,
  monthly_expenses numeric DEFAULT 0,
  monthly_savings_goal numeric DEFAULT 0,
  investment_strategy text,
  financial_goals text[] DEFAULT '{}',
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- RLS Policies for Planning Horizons
ALTER TABLE planning_horizons ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their planning horizons"
  ON planning_horizons FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own planning horizons"
  ON planning_horizons FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own planning horizons"
  ON planning_horizons FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own planning horizons"
  ON planning_horizons FOR DELETE
  USING (auth.uid() = user_id);

-- RLS Policies for Financial Strategy
ALTER TABLE financial_strategy ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their financial strategy"
  ON financial_strategy FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own financial strategy"
  ON financial_strategy FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own financial strategy"
  ON financial_strategy FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own financial strategy"
  ON financial_strategy FOR DELETE
  USING (auth.uid() = user_id);

-- Create indexes for better performance
CREATE INDEX idx_planning_horizons_user_id ON planning_horizons(user_id);
CREATE INDEX idx_financial_strategy_user_id ON financial_strategy(user_id);
