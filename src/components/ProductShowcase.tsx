"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { DoorOpen, Wind, Columns3, Package, ChevronRight } from "lucide-react";

const icons = [DoorOpen, Wind, Columns3, Package];
const colors = [
  "bg-amber-100 text-amber-700", "bg-sky-100 text-sky-700", "bg-indigo-100 text-indigo-700",
  "bg-green-100 text-green-700", "bg-rose-100 text-rose-700", "bg-teal-100 text-teal-700"
];

const defaultDesc = "Premium building material solutions designed for durability, performance, and aesthetic excellence in every project.";

export default function ProductShowcase() {
  const t = useTranslations("home");
  const [categories, setCategories] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/admin/categories").then((r) => r.ok && r.json()).then((data) => {
      if (Array.isArray(data)) setCategories(data.filter((c: any) => !c.parentId));
    }).catch(() => {});
  }, []);

  if (categories.length === 0) return null;

  return (
    <section className="bg-gray-50 py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">{t("products_showcase_title")}</h2>
          <p className="mt-3 text-gray-600">{t("products_showcase_subtitle")}</p>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat: any, i: number) => {
            const Icon = icons[i % icons.length];
            const iconColor = colors[i % colors.length];
            return (
              <Link key={cat.id} href={"/products/" + cat.id}
                className="group rounded-xl bg-white border border-gray-200 p-8 text-center hover:shadow-lg transition-all hover:-translate-y-1">
                <div className={"mx-auto flex h-16 w-16 items-center justify-center rounded-xl " + iconColor}>
                  <Icon className="h-8 w-8" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-gray-900 group-hover:text-blue-700 transition-colors">{cat.nameEn}</h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">{defaultDesc}</p>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 mt-4 group-hover:underline">
                  {t("hero_cta")} <ChevronRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}