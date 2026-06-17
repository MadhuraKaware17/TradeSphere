-- TradeSphere X AI Extended Tables

-- Financial Profiles (for Digital Twin)
CREATE TABLE financial_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  salary DECIMAL(12,2) DEFAULT 0,
  other_income DECIMAL(12,2) DEFAULT 0,
  fixed_deposits DECIMAL(15,2) DEFAULT 0,
  mutual_funds DECIMAL(15,2) DEFAULT 0,
  stocks DECIMAL(15,2) DEFAULT 0,
  gold DECIMAL(15,2) DEFAULT 0,
  real_estate DECIMAL(15,2) DEFAULT 0,
  cash DECIMAL(12,2) DEFAULT 0,
  crypto DECIMAL(15,2) DEFAULT 0,
  home_loan DECIMAL(15,2) DEFAULT 0,
  car_loan DECIMAL(15,2) DEFAULT 0,
  personal_loan DECIMAL(15,2) DEFAULT 0,
  credit_card_debt DECIMAL(12,2) DEFAULT 0,
  monthly_expenses DECIMAL(12,2) DEFAULT 0,
  insurance_cover DECIMAL(15,2) DEFAULT 0,
  emergency_fund DECIMAL(12,2) DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id)
);

ALTER TABLE financial_profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "fp_sel" ON financial_profiles FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY "fp_ins" ON financial_profiles FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());
CREATE POLICY "fp_upd" ON financial_profiles FOR UPDATE TO authenticated USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

-- Financial Projections (Digital Twin)
CREATE TABLE financial_projections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  year INTEGER NOT NULL,
  net_worth DECIMAL(18,2),
  investments DECIMAL(18,2),
  savings DECIMAL(15,2),
  projection_type TEXT DEFAULT 'baseline',
  assumptions JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, year, projection_type)
);

ALTER TABLE financial_projections ENABLE ROW LEVEL SECURITY;
CREATE POLICY "fproj_sel" ON financial_projections FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY "fproj_ins" ON financial_projections FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());

-- Courses for Education Hub
CREATE TABLE courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  category TEXT,
  difficulty TEXT DEFAULT 'beginner',
  duration_minutes INTEGER,
  lessons_count INTEGER DEFAULT 0,
  enrollments_count INTEGER DEFAULT 0,
  thumbnail_url TEXT,
  is_published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
CREATE POLICY "courses_sel" ON courses FOR SELECT TO authenticated USING (TRUE);

-- Course Enrollments
CREATE TABLE course_enrollments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  progress INTEGER DEFAULT 0,
  completed_lessons TEXT[],
  started_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  UNIQUE(course_id, user_id)
);

ALTER TABLE course_enrollments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "ce_sel" ON course_enrollments FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY "ce_ins" ON course_enrollments FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());
CREATE POLICY "ce_upd" ON course_enrollments FOR UPDATE TO authenticated USING (user_id = auth.uid());

-- Quizzes
CREATE TABLE quizzes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  questions JSONB NOT NULL,
  passing_score INTEGER DEFAULT 60,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE quizzes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "quizzes_sel" ON quizzes FOR SELECT TO authenticated USING (TRUE);

-- Quiz Results
CREATE TABLE quiz_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  quiz_id UUID REFERENCES quizzes(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  score INTEGER,
  answers JSONB,
  passed BOOLEAN DEFAULT FALSE,
  completed_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(quiz_id, user_id)
);

ALTER TABLE quiz_results ENABLE ROW LEVEL SECURITY;
CREATE POLICY "qr_sel" ON quiz_results FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY "qr_ins" ON quiz_results FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());

-- AI Chat Sessions
CREATE TABLE ai_chat_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE ai_chat_sessions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "acs_sel" ON ai_chat_sessions FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY "acs_ins" ON ai_chat_sessions FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());
CREATE POLICY "acs_del" ON ai_chat_sessions FOR DELETE TO authenticated USING (user_id = auth.uid());

-- AI Chat Messages
CREATE TABLE ai_chat_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES ai_chat_sessions(id) ON DELETE CASCADE,
  role TEXT NOT NULL,
  content TEXT NOT NULL,
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE ai_chat_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "acm_sel" ON ai_chat_messages FOR SELECT TO authenticated 
  USING (session_id IN (SELECT id FROM ai_chat_sessions WHERE user_id = auth.uid()));
CREATE POLICY "acm_ins" ON ai_chat_messages FOR INSERT TO authenticated 
  WITH CHECK (session_id IN (SELECT id FROM ai_chat_sessions WHERE user_id = auth.uid()));

-- Challenges/Competitions
CREATE TABLE challenges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  type TEXT NOT NULL,
  start_date TIMESTAMPTZ NOT NULL,
  end_date TIMESTAMPTZ NOT NULL,
  prize_pool DECIMAL(15,2) DEFAULT 0,
  max_participants INTEGER DEFAULT 1000,
  participants_count INTEGER DEFAULT 0,
  status TEXT DEFAULT 'upcoming',
  rules JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE challenges ENABLE ROW LEVEL SECURITY;
CREATE POLICY "challenges_sel" ON challenges FOR SELECT TO authenticated USING (TRUE);

-- Challenge Participants
CREATE TABLE challenge_participants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  challenge_id UUID REFERENCES challenges(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  rank INTEGER,
  returns DECIMAL(10,4) DEFAULT 0,
  joined_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(challenge_id, user_id)
);

ALTER TABLE challenge_participants ENABLE ROW LEVEL SECURITY;
CREATE POLICY "cp_sel" ON challenge_participants FOR SELECT TO authenticated USING (TRUE);
CREATE POLICY "cp_ins" ON challenge_participants FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());

-- Market Indices
CREATE TABLE market_indices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT UNIQUE NOT NULL,
  value DECIMAL(12,4) NOT NULL,
  change DECIMAL(10,4) DEFAULT 0,
  change_percent DECIMAL(8,4) DEFAULT 0,
  high DECIMAL(12,4),
  low DECIMAL(12,4),
  open DECIMAL(12,4),
  previous_close DECIMAL(12,4),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE market_indices ENABLE ROW LEVEL SECURITY;
CREATE POLICY "mi_sel" ON market_indices FOR SELECT TO authenticated USING (TRUE);

-- Sector Performance
CREATE TABLE sector_performance (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sector TEXT UNIQUE NOT NULL,
  change_percent DECIMAL(8,4) DEFAULT 0,
  volume BIGINT DEFAULT 0,
  top_gainer TEXT,
  top_loser TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE sector_performance ENABLE ROW LEVEL SECURITY;
CREATE POLICY "sector_sel" ON sector_performance FOR SELECT TO authenticated USING (TRUE);

-- Stock Prices (real-time)
CREATE TABLE stock_prices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  symbol TEXT NOT NULL,
  price DECIMAL(12,4) NOT NULL,
  open_price DECIMAL(12,4),
  high_price DECIMAL(12,4),
  low_price DECIMAL(12,4),
  close_price DECIMAL(12,4),
  volume BIGINT DEFAULT 0,
  timestamp TIMESTAMPTZ DEFAULT NOW(),
  interval TEXT DEFAULT '1min'
);

CREATE INDEX idx_stock_prices_symbol_ts ON stock_prices(symbol, timestamp DESC);
ALTER TABLE stock_prices ENABLE ROW LEVEL SECURITY;
CREATE POLICY "sp_sel" ON stock_prices FOR SELECT TO authenticated USING (TRUE);

-- Add profile fields
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS level TEXT DEFAULT 'beginner';
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS xp_points INTEGER DEFAULT 0;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS investment_dna TEXT DEFAULT 'balanced';
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS risk_score INTEGER DEFAULT 50;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS financial_health_score INTEGER DEFAULT 0;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS total_net_worth DECIMAL(15,2) DEFAULT 0;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS monthly_salary DECIMAL(12,2);
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS is_premium BOOLEAN DEFAULT FALSE;

-- Copy trading followers
CREATE TABLE copy_followers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  follower_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  following_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  is_copying BOOLEAN DEFAULT FALSE,
  copy_allocation DECIMAL(15,2) DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(follower_id, following_id)
);

ALTER TABLE copy_followers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "cf_sel" ON copy_followers FOR SELECT TO authenticated USING (TRUE);
CREATE POLICY "cf_ins" ON copy_followers FOR INSERT TO authenticated WITH CHECK (follower_id = auth.uid());
CREATE POLICY "cf_del" ON copy_followers FOR DELETE TO authenticated USING (follower_id = auth.uid());