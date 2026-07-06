
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/routing";
import { ArrowLeft, Ruler, Weight, Thermometer, Shield, CheckCircle, Package } from "lucide-react";

const hardcoded: any = {
  "wpc_doors": {
    label: "wpc_doors",
    specs: [
      { icon: Ruler, label: "Thickness", value: "35mm / 40mm / 45mm" },
      { icon: Ruler, label: "Width", value: "600mm - 1200mm" },
      { icon: Ruler, label: "Height", value: "2000mm - 2400mm" },
      { icon: Weight, label: "Weight", value: "45 - 65 kg/m\u00b2" },
      { icon: Thermometer, label: "Fire Rating", value: "B1 (EN 13501)" },
      { icon: Shield, label: "Water Resistance", value: "Class 1" },
    ],
  },
  "aluminum_windows": {
    label: "aluminum_windows",
    specs: [
      { icon: Ruler, label: "Profile", value: "50mm - 70mm series" },
      { icon: Ruler, label: "Glass", value: "Double / Triple glazing" },
      { icon: Thermometer, label: "Thermal Break", value: "PA66 GF25" },
      { icon: Shield, label: "Air Tightness", value: "Class 6 (EN 12207)" },
      { icon: Weight, label: "Water Tightness", value: "Class 7A (EN 12208)" },
    ],
  },
  "office_partitions": {
    label: "office_partitions",
    specs: [
      { icon: Ruler, label: "Glass Thickness", value: "5mm - 12mm" },
      { icon: Ruler, label: "Profile", value: "28mm - 45mm" },
      { icon: Weight, label: "Max Height", value: "4000mm" },
      { icon: Thermometer, label: "Acoustic Rating", value: "RW 42-48 dB" },
      { icon: Shield, label: "Fire Rating", value: "EI 30-60" },
    ],
  },
};

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const t = await getTranslations("products");

  // Check if id is a category that has sub-categories
  const allCats = await fetch("http://localhost:3000/api/admin/categories", { cache: "no-store" }).then((r) => r.ok && r.json()).catch(() => []);
  const numId = parseInt(id);
  if (!isNaN(numId)) {
    const children = Array.isArray(allCats) ? allCats.filter((c: any) => c.parentId === numId) : [];
    if (children.length > 0) {
      return (
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <Link href="/products" className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-blue-700 mb-8">
            <ArrowLeft className="h-4 w-4" /> Back
          </Link>
          {(() => {
            const parent = Array.isArray(allCats) ? allCats.find((c: any) => c.id === numId) : null;
            return <h1 className="text-3xl font-bold text-gray-900 mb-8">{parent ? parent.nameEn : "Products"}</h1>;
          })()}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {children.map((child: any) => {
              let sSpecs = [];
              try { if (child.specs) sSpecs = JSON.parse(child.specs); } catch {}
              return (
              <Link key={child.id} href={"/products/" + child.id} className="group rounded-xl border border-gray-200 bg-white overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1">
                {child.image ? (
                  <img src={child.image} alt={child.nameEn} className="w-full h-44 object-cover" />
                ) : (
                  <div className="mx-auto flex h-44 items-center justify-center bg-gray-100"><Package className="h-12 w-12 text-gray-300" /></div>
                )}
                <div className="p-5 text-center">
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-700">{child.nameEn}</h3>
                  {child.descriptionEn && <p className="text-sm text-gray-600 mt-2 line-clamp-2">{child.descriptionEn}</p>}
                  {sSpecs.length > 0 && <p className="text-xs text-gray-500 mt-2">{sSpecs.slice(0, 2).map((s: any) => s.key + ": " + s.value).join(" | ")}</p>}
                  <p className="text-sm font-medium text-blue-700 mt-3 group-hover:underline">View Products</p>
                </div>
              </Link>
            )})}
          </div>
        </div>
      );
    }
  }

  // Hardcoded category product
  if (id in hardcoded && (id === "wpc_doors" || id === "aluminum_windows" || id === "office_partitions")) {
    const h = hardcoded[id];
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <Link href="/products" className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-blue-700 mb-8">
          <ArrowLeft className="h-4 w-4" /> {t("back")}
        </Link>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{t(h.label)}</h1>
        <p className="text-gray-600 mb-10">{t("specifications")}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {h.specs.map((spec: any, i: number) => (
            <div key={i} className="flex items-start gap-4 rounded-lg border border-gray-200 p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-700 shrink-0">
                <spec.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">{spec.label}</p>
                <p className="mt-0.5 text-sm font-medium text-gray-900">{spec.value}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/contact" className="inline-flex items-center rounded-lg bg-blue-700 px-8 py-3 text-sm font-semibold text-white hover:bg-blue-800 transition-colors">{t("inquiry")}</Link>
        </div>
      </div>
    );
  }

  // Admin-created product - fetch from API
  let product = null;
  try {
    const res = await fetch("http://localhost:3000/api/admin/products", { cache: "no-store" });
    if (res.ok) {
      const all = await res.json();
      const numId = parseInt(id);
      if (!isNaN(numId)) product = all.find((p: any) => p.id === numId) || null;
    }
  } catch {}

  // If no product found, check if id is a valid category (leaf) and show empty state
  if (!product) {
    const isCategory = Array.isArray(allCats) && allCats.some((c: any) => c.id === numId);
    if (!isNaN(numId) && isCategory) {
      const cat = Array.isArray(allCats) ? allCats.find((c: any) => c.id === numId) : null;
      return (
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 text-center">
          <Link href="/products" className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-blue-700 mb-8">
            <ArrowLeft className="h-4 w-4" /> {t("back")}
          </Link>
          {cat && cat.image && <img src={cat.image} alt={cat.nameEn} className="mx-auto h-48 w-96 object-cover rounded-xl mb-6" />}
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{cat ? cat.nameEn : "Category"}</h1>
          {cat && cat.descriptionEn && <p className="text-gray-600 max-w-2xl mx-auto mb-8">{cat.descriptionEn}</p>}
          <p className="text-gray-500 mb-8">{t("no_products")}</p>
          <Link href="/contact" className="inline-flex rounded-lg bg-blue-700 px-8 py-3 text-sm font-semibold text-white hover:bg-blue-800">{t("inquiry")}</Link>
        </div>
      );
    }
    notFound();
  }

  let pImages = [];
  try { if (product.images) pImages = JSON.parse(product.images); } catch {}
  let pSpecs = [];
  try { if (product.specs) pSpecs = JSON.parse(product.specs); } catch {}
  let pFeatures = [];
  try { if (product.features) pFeatures = product.features.split("\n").filter(Boolean); } catch {}

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <Link href="/products" className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-blue-700 mb-8">
        <ArrowLeft className="h-4 w-4" /> {t("back")}
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div>
          {pImages.length > 0 ? (
            <div className="grid grid-cols-2 gap-3">
              {pImages.map((img: any, i: number) => (
                <img key={i} src={img} alt={product.nameEn}
                  className={"rounded-xl object-cover border border-gray-200 cursor-pointer hover:opacity-90 transition-opacity " + (i === 0 ? "col-span-2 h-80" : "h-40")} />
              ))}
            </div>
          ) : (
            <div className="h-80 bg-gray-100 rounded-xl flex items-center justify-center">
              <Package className="h-16 w-16 text-gray-300" />
            </div>
          )}
        </div>

        <div>
          <h1 className="text-3xl font-bold text-gray-900">{product.nameEn}</h1>
          {product.nameZh && <p className="text-lg text-gray-500 mt-1">{product.nameZh}</p>}
          {product.price && <p className="text-xl font-bold text-blue-700 mt-3">{product.price}</p>}
          {product.description && <p className="text-gray-700 leading-relaxed mt-6">{product.description}</p>}

          {pFeatures.length > 0 && (
            <div className="mt-6 space-y-2">
              {pFeatures.map((f: any, i: number) => (
                <div key={i} className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700">{f}</span>
                </div>
              ))}
            </div>
          )}

          {pSpecs.length > 0 && (
            <div className="mt-8">
              <h2 className="text-lg font-bold text-gray-900 mb-4">{t("specifications")}</h2>
              <div className="space-y-2">
                {pSpecs.map((s: any, i: number) => (
                  <div key={i} className="flex justify-between py-2 border-b border-gray-100 last:border-0">
                    <span className="text-sm text-gray-500">{s.key}</span>
                    <span className="text-sm font-medium text-gray-900">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8">
            <Link href="/contact" className="inline-flex items-center rounded-lg bg-blue-700 px-8 py-3 text-sm font-semibold text-white hover:bg-blue-800 transition-colors">
              {t("inquiry")}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
