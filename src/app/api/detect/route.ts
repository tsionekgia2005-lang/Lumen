import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

/**
 * Demo detection endpoint.
 * Seeds realistic subscription findings so the full product flow can be tested
 * without real email OAuth.
 */
export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const mockFindings = [
      {
        id: crypto.randomUUID(),
        user_id: user.id,
        merchant_name: "Adobe Creative Cloud",
        amount: 59.99,
        currency: "EUR",
        billing_period: "monthly" as const,
        status: "action_available" as const,
        is_waste: true,
        waste_reason: "No recent login activity detected",
        potential_yearly_saving: 719.88,
        created_at: new Date().toISOString(),
      },
      {
        id: crypto.randomUUID(),
        user_id: user.id,
        merchant_name: "Spotify Family",
        amount: 17.99,
        currency: "EUR",
        billing_period: "monthly" as const,
        status: "detected" as const,
        is_waste: false,
        potential_yearly_saving: 0,
        created_at: new Date().toISOString(),
      },
      {
        id: crypto.randomUUID(),
        user_id: user.id,
        merchant_name: "Gym Membership",
        amount: 45.0,
        currency: "EUR",
        billing_period: "monthly" as const,
        status: "action_available" as const,
        is_waste: true,
        waste_reason: "No check-ins in the last 90 days",
        potential_yearly_saving: 540,
        created_at: new Date().toISOString(),
      },
      {
        id: crypto.randomUUID(),
        user_id: user.id,
        merchant_name: "Cloud Storage Pro",
        amount: 9.99,
        currency: "EUR",
        billing_period: "monthly" as const,
        status: "detected" as const,
        is_waste: true,
        waste_reason: "Using less than 5% of storage",
        potential_yearly_saving: 119.88,
        created_at: new Date().toISOString(),
      },
      {
        id: crypto.randomUUID(),
        user_id: user.id,
        merchant_name: "Digital News Subscription",
        amount: 12.0,
        currency: "EUR",
        billing_period: "monthly" as const,
        status: "action_available" as const,
        is_waste: true,
        waste_reason: "Almost no article opens in the last 60 days",
        potential_yearly_saving: 144,
        created_at: new Date().toISOString(),
      },
    ];

    try {
      await supabase.from("subscription_findings").delete().eq("user_id", user.id);
      const { data, error } = await supabase
        .from("subscription_findings")
        .insert(
          mockFindings.map(({ id, created_at, ...rest }) => rest)
        )
        .select();

      if (!error && data) {
        return NextResponse.json({
          success: true,
          findings: data,
          message: "Detection complete.",
        });
      }
    } catch {
      // Tables may not exist yet
    }

    return NextResponse.json({
      success: true,
      findings: mockFindings,
      message: "Detection complete (demo mode).",
    });
  } catch (error: any) {
    console.error("Detect error:", error);
    return NextResponse.json(
      { error: error.message || "Detection failed" },
      { status: 500 }
    );
  }
}
