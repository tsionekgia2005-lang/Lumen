"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";

export function Footer() {
  const t = useTranslations("common");

  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 font-bold text-white text-sm">
              L
            </div>
            <span className="font-semibold text-zinc-900">{t("appName")}</span>
          </div>
          <p className="text-sm text-zinc-500 text-center">
            © {new Date().getFullYear()} Lumen. {t("tagline")}.
          </p>
          <div className="flex gap-6 text-sm text-zinc-500">
            <Link href="/#features" className="hover:text-zinc-900 transition-colors">
              {t("features")}
            </Link>
            <Link href="/#pricing" className="hover:text-zinc-900 transition-colors">
              {t("pricing")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
