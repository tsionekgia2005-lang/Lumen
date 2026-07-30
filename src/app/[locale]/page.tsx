import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { Search, AlertTriangle, Zap, BarChart3, Check } from "lucide-react";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "landing" });
  return {
    title: "Lumen – Your money, cleared automatically",
    description: t("heroSubtitle"),
    alternates: {
      languages: { en: "/en", el: "/el", fr: "/fr", de: "/de", es: "/es" },
    },
  };
}

export default async function LandingPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "landing" });
  const tc = await getTranslations({ locale, namespace: "common" });

  const features = [
    { icon: Search, title: t("feature1Title"), desc: t("feature1Desc") },
    { icon: AlertTriangle, title: t("feature2Title"), desc: t("feature2Desc") },
    { icon: Zap, title: t("feature3Title"), desc: t("feature3Desc") },
    { icon: BarChart3, title: t("feature4Title"), desc: t("feature4Desc") },
  ];

  const plans = [
    {
      name: t("starterName"),
      price: t("starterPrice"),
      period: t("starterPeriod"),
      desc: t("starterDesc"),
      features: t.raw("starterFeatures") as string[],
      popular: false,
      href: "/signup?plan=starter",
    },
    {
      name: t("proName"),
      price: t("proPrice"),
      period: t("proPeriod"),
      desc: t("proDesc"),
      features: t.raw("proFeatures") as string[],
      popular: true,
      href: "/signup?plan=pro",
    },
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative overflow-hidden pt-16 pb-24 sm:pt-24 sm:pb-32">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-50/80 to-zinc-50 pointer-events-none" />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-sm text-emerald-800 mb-8">
            {tc("tagline")}
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-900 text-balance leading-[1.15]">
            {t("heroTitle")}
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-zinc-600 max-w-2xl mx-auto text-balance">
            {t("heroSubtitle")}
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/signup"
              className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-emerald-500/25 hover:bg-emerald-500 transition-all"
            >
              {t("ctaPrimary")}
            </Link>
            <Link
              href="/#features"
              className="inline-flex items-center justify-center rounded-xl border border-zinc-300 bg-white px-8 py-3.5 text-base font-medium text-zinc-700 hover:bg-zinc-50 transition-colors"
            >
              {t("ctaSecondary")}
            </Link>
          </div>
          <p className="mt-8 text-sm text-zinc-500">{t("socialProof")}</p>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((f, i) => (
              <div
                key={i}
                className="rounded-2xl border border-zinc-200 bg-zinc-50/50 p-8 hover:border-emerald-200 hover:shadow-md transition-all"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 mb-5">
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-zinc-900 mb-3">{f.title}</h3>
                <p className="text-zinc-600 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 bg-zinc-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900">{t("pricingTitle")}</h2>
            <p className="mt-3 text-lg text-zinc-600">{t("pricingSubtitle")}</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-2xl border p-7 flex flex-col bg-white ${
                  plan.popular
                    ? "border-emerald-500 shadow-xl shadow-emerald-500/10 scale-[1.02]"
                    : "border-zinc-200"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-emerald-600 px-3 py-0.5 text-xs font-semibold text-white">
                    Most popular
                  </div>
                )}
                <div className="mb-5">
                  <h3 className="text-lg font-semibold text-zinc-900">{plan.name}</h3>
                  <p className="mt-1 text-sm text-zinc-500">{plan.desc}</p>
                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-zinc-900">{plan.price}</span>
                    <span className="text-zinc-500">{plan.period}</span>
                  </div>
                </div>
                <ul className="space-y-2.5 mb-7 flex-1">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-zinc-700">
                      <Check className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                      {feat}
                    </li>
                  ))}
                </ul>
                <Link
                  href={plan.href}
                  className={`block w-full text-center rounded-xl py-3 font-semibold transition-colors ${
                    plan.popular
                      ? "bg-emerald-600 text-white hover:bg-emerald-500"
                      : "bg-zinc-100 text-zinc-900 hover:bg-zinc-200"
                  }`}
                >
                  {tc("startNow")}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900">{t("ctaTitle")}</h2>
          <p className="mt-4 text-lg text-zinc-600">{t("ctaSubtitle")}</p>
          <Link
            href="/signup"
            className="mt-8 inline-flex items-center justify-center rounded-xl bg-emerald-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-emerald-500/25 hover:bg-emerald-500 transition-all"
          >
            {t("ctaButton")}
          </Link>
        </div>
      </section>
    </div>
  );
}
