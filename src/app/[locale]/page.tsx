import { useTranslations } from "next-intl";
import VideoSection from "@/components/VideoSection";
import HeroSection from "@/components/HeroSection";
import ProductShowcase from "@/components/ProductShowcase";
import AboutBrief from "@/components/AboutBrief";
import { Link } from "@/i18n/routing";
import { Shield, Ruler, Truck, Star, Settings, Building2, Users, ClipboardCheck, Factory, Phone, ChevronRight, CheckCircle, ArrowRight, Columns3, Video, Wrench, ShieldCheck } from "lucide-react";

export default function HomePage() {
  const t = useTranslations("home");

  const features = [
    { icon: Shield, title: t("feature1_title"), desc: t("feature1_desc") },
    { icon: Ruler, title: t("feature2_title"), desc: t("feature2_desc") },
    { icon: Truck, title: t("feature3_title"), desc: t("feature3_desc") },
    { icon: Wrench, title: t("feature4_title"), desc: t("feature4_desc") },

  ];

  const whyItems = [
    { icon: Shield, title: t("why_q1"), desc: t("why_q1_desc") },
    { icon: Settings, title: t("why_q2"), desc: t("why_q2_desc") },
    { icon: Truck, title: t("why_q3"), desc: t("why_q3_desc") },
    { icon: Users, title: t("why_q4"), desc: t("why_q4_desc") },
    { icon: Factory, title: t("why_q5"), desc: t("why_q5_desc") },
    { icon: ShieldCheck, title: t("why_q6"), desc: t("why_q6_desc") },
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
            <HeroSection />

      {/* ==================== ABOUT ==================== */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AboutBrief />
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

      <VideoSection />

      {/* ==================== STATS ==================== */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-800 py-12">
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

            <ProductShowcase />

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
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 text-center">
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
