"use client";

import { useState, useEffect } from "react";
import { useLocale } from "next-intl";
import { Link } from "@/i18n/routing";
import { Building2, ChevronRight } from "lucide-react";

export default function AboutBrief() {
  const locale = useLocale();
  const [config, setConfig] = useState<any>(null);

  useEffect(() => {
    fetch("/api/admin/settings").then((r) => r.ok && r.json()).then(setConfig).catch(() => {});
  }, []);

  const lang = locale === "zh" ? "Zh" : locale === "ar" ? "Ar" : "En";
  const brief = config ? config["aboutBrief" + lang] || "" : "";

  if (!brief) return null;

  return (
    <div>
      <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1.5 text-sm font-medium text-blue-800 mb-4">
        <Building2 className="h-4 w-4" />
        <span>Shining Pearl Industrial Co., Ltd.</span>
      </div>
      <h2 className="text-3xl font-bold text-gray-900 mb-6">About Us</h2>
      <p className="text-gray-600 leading-relaxed mb-8">{brief}</p>
      <Link href="/about" className="inline-flex items-center gap-2 text-blue-700 font-semibold hover:text-blue-800 transition-colors group">
        Learn More <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
      </Link>
    </div>
  );
}
