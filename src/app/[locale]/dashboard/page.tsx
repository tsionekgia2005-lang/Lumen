import { setRequestLocale } from "next-intl/server";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "@/i18n/routing";
import { DashboardClient } from "@/components/dashboard/DashboardClient";

type Props = { params: Promise<{ locale: string }> };

export default async function DashboardPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect({ href: "/login", locale });
  }

  const { data: findings } = await supabase
    .from("subscription_findings")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(50);

  const { data: savings } = await supabase
    .from("savings_events")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  const { data: subscription } = await supabase
    .from("subscriptions")
    .select("*")
    .eq("user_id", user.id)
    .eq("status", "active")
    .maybeSingle();

  const totalSaved = (savings || []).reduce((sum, s) => sum + Number(s.amount), 0);
  const thisMonthSaved = (savings || [])
    .filter((s) => {
      const d = new Date(s.created_at);
      const now = new Date();
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    })
    .reduce((sum, s) => sum + Number(s.amount), 0);

  return (
    <DashboardClient
      userId={user.id}
      initialFindings={findings || []}
      totalSaved={totalSaved}
      thisMonthSaved={thisMonthSaved}
      subscription={subscription}
      locale={locale}
    />
  );
}
