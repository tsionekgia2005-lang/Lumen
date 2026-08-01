import { setRequestLocale } from "next-intl/server";
import { createClient } from "@lib/supabase/server";
import { redirect } from "@i18n/routing";
import { DashboardClient } from "@components/dashboard/DashboardClient";

type Props = { params: Promise<{ locale: string }> };

export default async function DashboardPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale({ locale });

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // ✅ ΑΝ ΔΕΝ ΥΠΑΡΧΕΙ ΧΡΗΣΤΗΣ → ΑΝΑΚΑΤΕΥΘΥΝΣΗ ΣΤΟ LOGIN
  if (!user) {
    redirect({ href: "/login", locale });
    return null; // Το return είναι απαραίτητο για TypeScript
  }

  // Τώρα το user είναι σίγουρα μη-null – τα queries δουλεύουν κανονικά
  const { data: findings } = await supabase
    .from("subscription_findings")
    .select("**")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(50);

  const { data: savings } = await supabase
    .from("savings_events")
    .select("**")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  const { data: subscription } = await supabase
    .from("subscriptions")
    .select("**")
    .eq("user_id", user.id)
    .eq("status", "active")
    .maybeSingle();

  return (
    <DashboardClient
      userId={user.id}
      initialFindings={findings || []}
      totalSaved={0} // ή ό,τι θες να υπολογίσεις
      thisMonthSaved={0}
      subscription={subscription}
      locale={locale}
    />
  );
}
