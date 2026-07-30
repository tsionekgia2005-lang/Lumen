export type FindingStatus = "detected" | "action_available" | "cancelled" | "kept" | "ignored";

export interface SubscriptionFinding {
  id: string;
  user_id: string;
  merchant_name: string;
  amount: number;
  currency: string;
  billing_period: "monthly" | "yearly" | "other";
  last_charged_at?: string;
  status: FindingStatus;
  is_waste: boolean;
  waste_reason?: string;
  potential_yearly_saving: number;
  action_url?: string;
  created_at: string;
}

export interface SavingsEvent {
  id: string;
  user_id: string;
  amount: number;
  currency: string;
  description: string;
  related_finding_id?: string;
  created_at: string;
}

export interface Subscription {
  id: string;
  user_id: string;
  stripe_customer_id: string;
  stripe_subscription_id: string;
  plan: "starter" | "pro";
  status: "active" | "canceled" | "past_due" | "trialing";
  current_period_end: string;
}
