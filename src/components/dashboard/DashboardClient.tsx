"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { formatCurrency } from "@/lib/utils";
import {
  Mail,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Loader2,
} from "lucide-react";
import type { SubscriptionFinding, Subscription } from "@/types";

interface Props {
  userId: string;
  initialFindings: SubscriptionFinding[];
  totalSaved: number;
  thisMonthSaved: number;
  subscription: Subscription | null;
  locale: string;
}

export function DashboardClient({
  initialFindings,
  totalSaved,
  thisMonthSaved,
  subscription,
  locale,
}: Props) {
  const t = useTranslations("dashboard");
  const tc = useTranslations("common");
  const [findings, setFindings] = useState<SubscriptionFinding[]>(initialFindings);
  const [connecting, setConnecting] = useState(false);

  const potentialSavings = findings
    .filter((f) => f.is_waste && f.status !== "cancelled" && f.status !== "kept")
    .reduce((sum, f) => sum + Number(f.potential_yearly_saving || 0), 0);

  const actionNeeded = findings.filter(
    (f) => f.status === "action_available" || (f.is_waste && f.status === "detected")
  );

  const handleConnectEmail = async () => {
    setConnecting(true);
    try {
      // Demo flow: calls /api/detect which seeds realistic mock findings.
      // Production: first OAuth (Gmail/Outlook), then real email analysis with OpenAI.
      const res = await fetch("/api/detect", { method: "POST" });
      const data = await res.json();
      if (data.findings) {
        setFindings(data.findings);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setConnecting(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900">{t("title")}</h1>
        <p className="mt-2 text-zinc-500">{t("subtitle")}</p>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <div className="rounded-2xl border border-zinc-200 bg-white p-5">
          <p className="text-sm text-zinc-500">{t("totalSaved")}</p>
          <p className="mt-1 text-2xl font-bold text-emerald-600">
            {formatCurrency(totalSaved, "EUR", locale)}
          </p>
        </div>
        <div className="rounded-2xl border border-zinc-200 bg-white p-5">
          <p className="text-sm text-zinc-500">{t("thisMonth")}</p>
          <p className="mt-1 text-2xl font-bold text-zinc-900">
            {formatCurrency(thisMonthSaved, "EUR", locale)}
          </p>
        </div>
        <div className="rounded-2xl border border-zinc-200 bg-white p-5">
          <p className="text-sm text-zinc-500">{t("activeSubscriptions")}</p>
          <p className="mt-1 text-2xl font-bold text-zinc-900">{findings.length}</p>
        </div>
        <div className="rounded-2xl border border-zinc-200 bg-white p-5">
          <p className="text-sm text-zinc-500">{t("potentialSavings")}</p>
          <p className="mt-1 text-2xl font-bold text-amber-600">
            {formatCurrency(potentialSavings, "EUR", locale)}
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Connect Email */}
          {findings.length === 0 && (
            <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-8 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 mb-5">
                <Mail className="h-7 w-7" />
              </div>
              <h2 className="text-lg font-semibold text-zinc-900 mb-2">{t("connectEmail")}</h2>
              <p className="text-sm text-zinc-500 max-w-md mx-auto mb-6">
                {t("connectEmailDesc")}
              </p>
              <button
                onClick={handleConnectEmail}
                disabled={connecting}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-500 disabled:opacity-60 transition-colors"
              >
                {connecting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="h-4 w-4" />
                )}
                {tc("connect")}
              </button>
            </div>
          )}

          {/* Findings list */}
          <div className="rounded-2xl border border-zinc-200 bg-white overflow-hidden">
            <div className="px-6 py-4 border-b border-zinc-100">
              <h2 className="font-semibold text-zinc-900">{t("recentFindings")}</h2>
            </div>

            {findings.length === 0 ? (
              <div className="px-6 py-12 text-center text-sm text-zinc-500">
                {t("noFindings")}
              </div>
            ) : (
              <div className="divide-y divide-zinc-100">
                {findings.map((finding) => (
                  <div key={finding.id} className="px-6 py-4 flex items-center justify-between gap-4 hover:bg-zinc-50 transition-colors">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-zinc-900 truncate">
                          {finding.merchant_name}
                        </p>
                        {finding.is_waste && (
                          <span className="inline-flex items-center rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700">
                            Waste
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-zinc-500 mt-0.5">
                        {formatCurrency(Number(finding.amount), finding.currency, locale)} / {finding.billing_period}
                        {finding.waste_reason && ` · ${finding.waste_reason}`}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {finding.status === "cancelled" ? (
                        <span className="inline-flex items-center gap-1 text-xs text-emerald-600 font-medium">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Cancelled
                        </span>
                      ) : finding.is_waste ? (
                        <button className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500 transition-colors">
                          {tc("cancelSub")}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      ) : (
                        <button className="text-xs text-zinc-500 hover:text-zinc-700">
                          {tc("keep")}
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Recommended actions */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-6">
            <h2 className="font-semibold text-zinc-900 mb-4 flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-amber-500" />
              {t("recommendedActions")}
            </h2>
            {actionNeeded.length === 0 ? (
              <p className="text-sm text-zinc-500">
                {findings.length === 0
                  ? "Connect an email to get recommendations."
                  : "No urgent actions right now. You’re in good shape."}
              </p>
            ) : (
              <div className="space-y-3">
                {actionNeeded.slice(0, 5).map((f) => (
                  <div key={f.id} className="rounded-xl bg-amber-50 border border-amber-100 p-3">
                    <p className="text-sm font-medium text-zinc-900">{f.merchant_name}</p>
                    <p className="text-xs text-zinc-500 mt-0.5">
                      Potential save: {formatCurrency(Number(f.potential_yearly_saving), "EUR", locale)}/year
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Plan status */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-6">
            <h2 className="font-semibold text-zinc-900 mb-3">Plan</h2>
            <p className="text-sm text-zinc-500 mb-4">
              {subscription ? (
                <>Current plan: <span className="font-medium text-zinc-900 capitalize">{subscription.plan}</span></>
              ) : (
                "No active plan"
              )}
            </p>
            {!subscription && (
  <a
    href={`/${locale}/pricing`}
    className="block w-full text-center rounded-xl bg-emerald-600 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
  >
    {tc("upgrade")}
  </a>
)}
              
                
                
              
                
              
        
          </div>
        </div>
      </div>
    </div>
  );
}
