"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { DoorOpen, Wind, Columns3, Package } from "lucide-react";

const iconList = [DoorOpen, Wind, Columns3, Package];

export default function ProductsPage() {
  const t = useTranslations("products");
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/admin/products").then((r) => r.ok && r.json()).then((data) => {
      if (Array.isArray(data)) setProducts(data);
    }).catch(() => {});
    fetch("/api/admin/categories").then((r) => r.ok && r.json()).then((data) => {
      if (Array.isArray(data)) setCategories(data.filter((c: any) => !c.parentId));
    }).catch(() => {});
  }, []);

  function getCatIcon(index: number) {
    return iconList[index % iconList.length];
  }

  function getCatColor(index: number) {
    const colors = ["bg-amber-100 text-amber-700", "bg-sky-100 text-sky-700", "bg-indigo-100 text-indigo-700", "bg-green-100 text-green-700", "bg-rose-100 text-rose-700", "bg-teal-100 text-teal-700"];
    return colors[index % colors.length];
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center mb-14">
        <h1 className="text-3xl font-bold text-gray-900">{t("title")}</h1>
        <p className="mt-3 text-gray-600">{t("subtitle")}</p>
      </div>

      {categories.length > 0 && (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 mb-16">
          {categories.map((cat, i) => {
            const Icon = getCatIcon(i);
            return (
              <Link key={cat.id} href={"/products/" + cat.id}
                className="group rounded-xl border border-gray-200 bg-white overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1">
                {cat.image ? (
                  <img src={cat.image} alt={cat.nameEn} className="w-full h-44 object-cover" />
                ) : (
                  <div className={"mx-auto flex h-44 w-full items-center justify-center " + getCatColor(i)}>
                    <Icon className="h-12 w-12" />
                  </div>
                )}
                <div className="p-5 text-center">
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">{cat.nameEn}</h3>
                  {cat.descriptionEn && <p className="text-sm text-gray-600 mt-2 line-clamp-2">{cat.descriptionEn}</p>}
                  <p className="mt-2 text-sm text-gray-500">{t("view_details")}</p>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {products.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">{t("title")}</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p: any) => {
              let imgs = [];
              try { if (p.images) imgs = JSON.parse(p.images); } catch {}
              return (
                <Link key={p.id} href={"/products/" + p.id}
                  className="rounded-xl border border-gray-200 bg-white overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1 group">
                  {imgs.length > 0 ? (
                    <img src={imgs[0]} alt={p.nameEn} className="w-full h-48 object-cover" />
                  ) : (
                    <div className="w-full h-48 bg-gray-100 flex items-center justify-center">
                      <Package className="h-12 w-12 text-gray-300" />
                    </div>
                  )}
                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-700">{p.nameEn}</h3>
                    {p.price && <p className="text-sm font-medium text-blue-700 mt-1">{p.price}</p>}
                    {p.description && <p className="text-sm text-gray-600 mt-2 line-clamp-2">{p.description}</p>}
                    <p className="text-sm font-medium text-blue-700 mt-3 group-hover:underline">{t("view_details")}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
