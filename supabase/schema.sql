-- Lumen Database Schema

-- Detected subscription findings
CREATE TABLE IF NOT EXISTS subscription_findings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  merchant_name TEXT NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  currency TEXT NOT NULL DEFAULT 'EUR',
  billing_period TEXT NOT NULL DEFAULT 'monthly' CHECK (billing_period IN ('monthly', 'yearly', 'other')),
  last_charged_at TIMESTAMPTZ,
  status TEXT NOT NULL DEFAULT 'detected' CHECK (status IN ('detected', 'action_available', 'cancelled', 'kept', 'ignored')),
  is_waste BOOLEAN DEFAULT false,
  waste_reason TEXT,
  potential_yearly_saving DECIMAL(10,2) DEFAULT 0,
  action_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Savings events (when user actually saves money)
CREATE TABLE IF NOT EXISTS savings_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  amount DECIMAL(10,2) NOT NULL,
  currency TEXT NOT NULL DEFAULT 'EUR',
  description TEXT NOT NULL,
  related_finding_id UUID REFERENCES subscription_findings(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- User subscriptions to Lumen
CREATE TABLE IF NOT EXISTS subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE,
  stripe_customer_id TEXT NOT NULL,
  stripe_subscription_id TEXT,
  plan TEXT NOT NULL CHECK (plan IN ('starter', 'pro')),
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'canceled', 'past_due', 'trialing')),
  current_period_end TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_findings_user ON subscription_findings(user_id);
CREATE INDEX IF NOT EXISTS idx_findings_status ON subscription_findings(status);
CREATE INDEX IF NOT EXISTS idx_savings_user ON savings_events(user_id);
CREATE INDEX IF NOT EXISTS idx_subscriptions_user ON subscriptions(user_id);

-- RLS
ALTER TABLE subscription_findings ENABLE ROW LEVEL SECURITY;
ALTER TABLE savings_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users own their findings"
  ON subscription_findings FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users own their savings"
  ON savings_events FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view own subscription"
  ON subscriptions FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Service role manages subscriptions"
  ON subscriptions FOR ALL
  USING (true)
  WITH CHECK (true);
