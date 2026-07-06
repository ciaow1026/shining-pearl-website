import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { CheckCircle } from "lucide-react";
import AboutIntro from "@/components/AboutIntro";

export default function AboutPage() {
  const t = useTranslations("about");

  const reasons = [
    t("reason1"), t("reason2"), t("reason3"), t("reason4")
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center mb-14">
        <h1 className="text-3xl font-bold text-gray-900">{t("title")}</h1>
        <p className="mt-3 text-gray-600">{t("subtitle")}</p>
      </div>

      <AboutIntro />

      {/* Why us */}
      <h2 className="text-2xl font-bold text-gray-900 mb-6">{t("why_title")}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
        {reasons.map((reason, i) => (
          <div key={i} className="flex items-start gap-3 rounded-lg border border-gray-200 p-5">
            <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 shrink-0" />
            <p className="text-gray-700">{reason}</p>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="text-center">
        <Link href="/contact" className="inline-flex rounded-lg bg-blue-700 px-8 py-3 text-sm font-semibold text-white hover:bg-blue-800 transition-colors">
          {t("contact_cta")}
        </Link>
      </div>
    </div>
  );
}