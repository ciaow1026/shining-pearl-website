"use client";

import { useState, useEffect } from "react";
import { useLocale } from "next-intl";
import { Target, CheckCircle } from "lucide-react";
import { Link } from "@/i18n/routing";

export default function AboutIntro() {
  const locale = useLocale();
  const [config, setConfig] = useState<any>(null);

  useEffect(() => {
    fetch("/api/admin/settings").then((r) => r.ok && r.json()).then(setConfig).catch(() => {});
  }, []);

  const lang = locale === "zh" ? "Zh" : locale === "ar" ? "Ar" : "En";
  const intro = config ? config["aboutIntro" + lang] || "" : "";
  const brief = config ? config["aboutBrief" + lang] || "" : "";
  const title = locale === "zh" ? "关于我们" : locale === "ar" ? "من نحن" : "About Us";
  const subtitle = locale === "zh" ? "了解更多关于我们" : locale === "ar" ? "اعرف المزيد عنا" : "Learn more about us";

  if (!intro && !brief) return null;

  return (
    <div>
      
      <div className="rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 p-8 mb-12">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-blue-700 shrink-0">
            <Target className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">{locale === "zh" ? "公司介绍" : locale === "ar" ? "تعريف الشركة" : "Company Introduction"}</h2>
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">{intro || brief}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
