"use client";

import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/routing";
import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { User } from "@supabase/supabase-js";
import { Menu, X, Globe, LogOut, LayoutDashboard, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

const languages = [
  { code: "en", label: "English" },
  { code: "el", label: "Ελληνικά" },
  { code: "fr", label: "Français" },
  { code: "de", label: "Deutsch" },
  { code: "es", label: "Español" },
];

export function Header() {
  const t = useTranslations("common");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data: { user } }) => setUser(user));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
  };

  const switchLocale = (newLocale: string) => {
    router.replace(pathname, { locale: newLocale });
    setLangOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 font-bold text-white shadow-md shadow-emerald-500/20 group-hover:bg-emerald-500 transition-colors">
              L
            </div>
            <span className="text-lg font-semibold tracking-tight text-zinc-900">
              {t("appName")}
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="/#features" className="text-sm text-zinc-600 hover:text-zinc-900 transition-colors">
              {t("features")}
            </Link>
            <Link href="/#pricing" className="text-sm text-zinc-600 hover:text-zinc-900 transition-colors">
              {t("pricing")}
            </Link>
            {user && (
              <>
                <Link href="/dashboard" className="text-sm text-zinc-600 hover:text-zinc-900 transition-colors flex items-center gap-1.5">
                  <LayoutDashboard className="h-4 w-4" />
                  {t("dashboard")}
                </Link>
                <Link href="/settings" className="text-sm text-zinc-600 hover:text-zinc-900 transition-colors flex items-center gap-1.5">
                  <Settings className="h-4 w-4" />
                  {t("settings")}
                </Link>
              </>
            )}
          </nav>

          <div className="flex items-center gap-2">
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm text-zinc-600 hover:bg-zinc-100 transition-colors"
              >
                <Globe className="h-4 w-4" />
                <span className="uppercase hidden sm:inline text-xs font-medium">{locale}</span>
              </button>
              {langOpen && (
                <div className="absolute right-0 mt-2 w-40 rounded-xl border border-zinc-200 bg-white py-1 shadow-xl animate-fade-in">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => switchLocale(lang.code)}
                      className={cn(
                        "w-full px-4 py-2 text-left text-sm hover:bg-zinc-50 transition-colors",
                        locale === lang.code ? "text-emerald-600 font-medium" : "text-zinc-700"
                      )}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {user ? (
              <button
                onClick={handleLogout}
                className="hidden sm:flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-zinc-600 hover:bg-zinc-100 transition-colors"
              >
                <LogOut className="h-4 w-4" />
                {t("logout")}
              </button>
            ) : (
              <>
                <Link href="/login" className="hidden sm:block text-sm text-zinc-600 hover:text-zinc-900 px-3 py-2">
                  {t("login")}
                </Link>
                <Link
                  href="/signup"
                  className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500 transition-colors shadow-md shadow-emerald-500/20"
                >
                  {t("startNow")}
                </Link>
              </>
            )}

            <button className="md:hidden p-2 text-zinc-600" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-zinc-200 py-4 animate-slide-up">
            <nav className="flex flex-col gap-1">
              <Link href="/#features" className="px-3 py-2 text-zinc-700 hover:bg-zinc-100 rounded-lg" onClick={() => setMobileOpen(false)}>
                {t("features")}
              </Link>
              <Link href="/#pricing" className="px-3 py-2 text-zinc-700 hover:bg-zinc-100 rounded-lg" onClick={() => setMobileOpen(false)}>
                {t("pricing")}
              </Link>
              {user ? (
                <>
                  <Link href="/dashboard" className="px-3 py-2 text-zinc-700 hover:bg-zinc-100 rounded-lg" onClick={() => setMobileOpen(false)}>
                    {t("dashboard")}
                  </Link>
                  <Link href="/settings" className="px-3 py-2 text-zinc-700 hover:bg-zinc-100 rounded-lg" onClick={() => setMobileOpen(false)}>
                    {t("settings")}
                  </Link>
                  <button onClick={() => { handleLogout(); setMobileOpen(false); }} className="px-3 py-2 text-left text-zinc-700 hover:bg-zinc-100 rounded-lg">
                    {t("logout")}
                  </button>
                </>
              ) : (
                <Link href="/login" className="px-3 py-2 text-zinc-700 hover:bg-zinc-100 rounded-lg" onClick={() => setMobileOpen(false)}>
                  {t("login")}
                </Link>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
