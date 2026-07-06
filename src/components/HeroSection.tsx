"use client";

import { useState, useEffect } from "react";
import { useLocale } from "next-intl";
import { ArrowRight, Phone, Star } from "lucide-react";
import { Link } from "@/i18n/routing";

export default function HeroSection() {
  const locale = useLocale();
  const [config, setConfig] = useState<any>(null);
  const [categories, setCategories] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/admin/settings").then((r) => r.ok && r.json()).then(setConfig).catch(() => {});
    fetch("/api/admin/categories").then((r) => r.ok && r.json()).then((data) => {
      if (Array.isArray(data)) setCategories(data);
    }).catch(() => {});
  }, []);

  const lang = locale === "zh" ? "Zh" : locale === "ar" ? "Ar" : "En";
  const title = config ? config["heroTitle" + lang] : "";
  const subtitle = categories.map((c) => {
    if (locale === "zh") return c.nameZh;
    if (locale === "ar") return c.nameAr;
    return c.nameEn;
  }).filter(Boolean).join(" | ");

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800">
      <div className="absolute inset-0 hero-pattern opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-t from-blue-950/60 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14 relative">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-800/50 px-4 py-1.5 text-sm text-blue-200 border border-blue-700/50 mb-6">
            <Star className="h-4 w-4" />
            <span>Shining Pearl Industrial Co., Ltd.</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl leading-tight whitespace-nowrap">
            {title || "Shining Pearl | Premium Building Materials"}
          </h1>
          <p className="mt-6 text-lg leading-8 text-blue-100 max-w-2xl">
            {subtitle || "WPC Doors | Aluminum Windows | Office Partitions"}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link href="/products" className="inline-flex items-center gap-2 rounded-lg bg-white px-7 py-3 text-sm font-semibold text-blue-900 shadow-sm hover:bg-blue-50 transition-all hover:shadow-md">
              View Products <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-7 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors">
              <Phone className="h-4 w-4" /> Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
