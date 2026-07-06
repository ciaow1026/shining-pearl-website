const fs = require("fs");
const base = ".";

const page = `import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { Shield, Ruler, Truck, Star, Settings, Building2, Users, ClipboardCheck, Factory, Phone, ChevronRight, CheckCircle, ArrowRight } from "lucide-react";

export default function HomePage() {
  const t = useTranslations("home");

  const features = [
    { icon: Shield, title: t("feature1_title"), desc: t("feature1_desc") },
    { icon: Ruler, title: t("feature2_title"), desc: t("feature2_desc") },
    { icon: Truck, title: t("feature3_title"), desc: t("feature3_desc") },
  ];

  const whyItems = [
    { icon: Shield, title: t("why_q1"), desc: t("why_q1_desc") },
    { icon: Settings, title: t("why_q2"), desc: t("why_q2_desc") },
    { icon: Truck, title: t("why_q3"), desc: t("why_q3_desc") },
    { icon: Users, title: t("why_q4"), desc: t("why_q4_desc") },
    { icon: Factory, title: t("why_q5"), desc: t("why_q5_desc") },
  ];

  const stats = [
    { value: "10+", label: t("stats_exp") },
    { value: "500+", label: t("stats_projects") },
    { value: "50+", label: t("stats_products") },
    { value: "1000+", label: t("stats_clients") },
  ];

  const processSteps = [
    { icon: ClipboardCheck, title: t("process_1"), desc: t("process_1_desc") },
    { icon: Ruler, title: t("process_2"), desc: t("process_2_desc") },
    { icon: Settings, title: t("process_3"), desc: t("process_3_desc") },
    { icon: Truck, title: t("process_4"), desc: t("process_4_desc") },
  ];

  return (
    <div>
      {/* ==================== HERO ==================== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-blue-950/60 to-transparent" />
        <div className="mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8 lg:py-40 relative">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-800/50 px-4 py-1.5 text-sm text-blue-200 border border-blue-700/50 mb-6">
              <Star className="h-4 w-4" />
              <span>Premium Building Materials Supplier in Saudi Arabia</span>
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl leading-tight">
              {t("hero_title")}
            </h1>
            <p className="mt-6 text-lg leading-8 text-blue-100 max-w-2xl">
              {t("hero_subtitle")}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link href="/products" className="inline-flex items-center gap-2 rounded-lg bg-white px-7 py-3 text-sm font-semibold text-blue-900 shadow-sm hover:bg-blue-50 transition-all hover:shadow-md">
                {t("hero_cta")} <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-7 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors">
                <Phone className="h-4 w-4" /> Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== ABOUT ==================== */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1.5 text-sm font-medium text-blue-800 mb-4">
                <Building2 className="h-4 w-4" />
                <span>Shining Pearl Industrial Co., Ltd.</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">{t("about_title")}</h2>
              <p className="text-gray-600 leading-relaxed mb-8">{t("about_desc")}</p>
              <Link href="/about" className="inline-flex items-center gap-2 text-blue-700 font-semibold hover:text-blue-800 transition-colors group">
                {t("about_contact_btn")} <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {features.map((f, i) => (
                <div key={i} className="rounded-xl border border-gray-200 bg-gray-50 p-6 hover:shadow-md transition-shadow">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-100 text-blue-700 mb-4">
                    <f.icon className="h-5.5 w-5.5" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">{f.title}</h3>
                  <p className="text-sm text-gray-600">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== STATS ==================== */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-800 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((s, i) => (
              <div key={i} className="text-white">
                <div className="text-4xl font-bold mb-1">{s.value}</div>
                <div className="text-sm text-blue-200">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== PRODUCTS ==================== */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900">{t("products_showcase_title")}</h2>
            <p className="mt-3 text-gray-600">{t("products_showcase_subtitle")}</p>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Shield, name: "WPC Doors", desc: "Premium wood-plastic composite doors with superior durability, fire resistance, and thermal insulation.", href: "/products/wpc_doors" },
              { icon: Building2, name: "Aluminum Windows", desc: "High-performance aluminum window systems with thermal break technology for maximum energy efficiency.", href: "/products/aluminum_windows" },
              { icon: Columns3, name: "Office Partitions", desc: "Modern office partition solutions combining glass and aluminum for flexible, professional workspaces.", href: "/products/office_partitions" },
            ].map((p, i) => (
              <Link key={i} href={p.href} className="group rounded-xl bg-white border border-gray-200 p-8 text-center hover:shadow-lg transition-all hover:-translate-y-1">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-xl bg-blue-100 text-blue-700 mb-5">
                  <p.icon className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-700 transition-colors">{p.name}</h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">{p.desc}</p>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 mt-4 group-hover:underline">
                  {t("hero_cta")} <ChevronRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== WHY CHOOSE US ==================== */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900">{t("why_title")}</h2>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyItems.map((item, i) => (
              <div key={i} className="flex gap-4 rounded-xl border border-gray-200 bg-white p-6 hover:shadow-md transition-shadow">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                  <item.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== PROCESS ==================== */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900">{t("process_title")}</h2>
            <p className="mt-3 text-gray-600">{t("process_subtitle")}</p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <div key={i} className="relative text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-blue-700 text-white mb-4 relative z-10">
                  <step.icon className="h-7 w-7" />
                </div>
                {i < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-7 left-[60%] w-[80%] h-0.5 bg-blue-200 z-0" />
                )}
                <div className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-blue-100 text-blue-700 text-sm font-bold mb-3">
                  {i + 1}
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{step.title}</h3>
                <p className="text-sm text-gray-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CTA ==================== */}
      <section className="bg-gradient-to-r from-blue-700 to-blue-600">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">{t("cta_title")}</h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">{t("cta_desc")}</p>
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-lg bg-white px-8 py-3.5 text-sm font-bold text-blue-800 shadow-sm hover:bg-blue-50 transition-all hover:shadow-md">
            {t("cta_btn")} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
`;

fs.writeFileSync(base + "/src/app/[locale]/page.tsx", page, "utf-8");
console.log("Homepage rewritten");