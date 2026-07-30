"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { createClient } from "@/lib/supabase/client";
import { Loader2, CreditCard, ExternalLink } from "lucide-react";
import type { Subscription } from "@/types";

interface Props {
  user: { id: string; email: string; full_name: string };
  subscription: Subscription | null;
  locale: string;
}

export function SettingsClient({ user, subscription }: Props) {
  const t = useTranslations("settings");
  const tc = useTranslations("common");
  const [name, setName] = useState(user.full_name);
  const [saving, setSaving] = useState(false);
  const [portalLoading, setPortalLoading] = useState(false);

  const handleUpdateProfile = async () => {
    setSaving(true);
    const supabase = createClient();
    await supabase.auth.updateUser({ data: { full_name: name } });
    setSaving(false);
  };

  const handleManageSubscription = async () => {
    setPortalLoading(true);
    try {
      const res = await fetch("/api/create-portal-session", { method: "POST" });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
    } catch (err) {
      console.error(err);
    } finally {
      setPortalLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
      <h1 className="text-3xl font-bold tracking-tight text-zinc-900 mb-10">{t("title")}</h1>

      <div className="rounded-2xl border border-zinc-200 bg-white p-6 mb-6">
        <h2 className="text-lg font-semibold text-zinc-900 mb-5">{t("profile")}</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-zinc-500 mb-1.5">{t("name")}</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
          </div>
          <div>
            <label className="block text-sm text-zinc-500 mb-1.5">{t("email")}</label>
            <input
              type="email"
              value={user.email}
              disabled
              className="w-full rounded-xl border border-zinc-300 bg-zinc-50 px-4 py-2.5 text-sm text-zinc-500 cursor-not-allowed"
            />
          </div>
          <button
            onClick={handleUpdateProfile}
            disabled={saving}
            className="flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500 disabled:opacity-60 transition-colors"
          >
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
            {t("updateProfile")}
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-zinc-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-zinc-900 mb-5">{t("subscription")}</h2>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-zinc-500">{t("currentPlan")}</p>
            <p className="text-xl font-semibold mt-1 capitalize text-zinc-900">
              {subscription?.plan || t("noPlan")}
            </p>
          </div>
          {subscription?.status === "active" ? (
            <button
              onClick={handleManageSubscription}
              disabled={portalLoading}
              className="flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium hover:bg-zinc-50 transition-colors"
            >
              {portalLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <CreditCard className="h-4 w-4" />}
              {tc("manageSubscription")}
              <ExternalLink className="h-3.5 w-3.5" />
            </button>
          ) : (
            <a
              href="/api/checkout?plan=pro"
              className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500 transition-colors"
            >
              {tc("upgrade")}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
