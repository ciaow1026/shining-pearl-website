"use client";

import { useState, useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { Package, Plus, Trash2, RefreshCw, Pencil, Upload, X, GripVertical } from "lucide-react";

interface SpecRow { key: string; value: string }
interface ProductForm {
  nameEn: string; nameZh: string; nameAr: string;
  category: string; price: string; description: string;
  features: string; specs: SpecRow[]; images: string[];
}

const emptyForm: ProductForm = {
  nameEn: "", nameZh: "", nameAr: "",
  category: "wpc_doors", price: "", description: "",
  features: "", specs: [{ key: "", value: "" }], images: []
};

const categories = [
  { value: "wpc_doors", label: "WPC Doors" },
  { value: "aluminum_windows", label: "Aluminum Windows & Doors" },
  { value: "office_partitions", label: "Office Partitions" },
];

export default function AdminProductsPage() {
  const t = useTranslations("admin");
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<ProductForm>({ ...emptyForm });
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  async function loadProducts() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/products");
      if (res.ok) setProducts(await res.json());
    } catch {}
    setLoading(false);
  }

  useEffect(() => { loadProducts(); }, []);

  function openAdd() {
    setForm({ ...emptyForm });
    setEditingId(null);
    setShowForm(true);
  }

  function openEdit(p: any) {
    let specs: SpecRow[] = [];
    try { if (p.specs) specs = JSON.parse(p.specs); } catch {}
    let images: string[] = [];
    try { if (p.images) images = JSON.parse(p.images); } catch {}
    setForm({
      nameEn: p.nameEn || "", nameZh: p.nameZh || "", nameAr: p.nameAr || "",
      category: p.category || "wpc_doors", price: p.price || "",
      description: p.description || "", features: p.features || "",
      specs: specs.length > 0 ? specs : [{ key: "", value: "" }],
      images: images,
    });
    setEditingId(p.id);
    setShowForm(true);
  }

  function updateField(field: keyof ProductForm, value: any) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function updateSpec(index: number, field: "key" | "value", val: string) {
    const specs = [...form.specs];
    specs[index] = { ...specs[index], [field]: val };
    updateField("specs", specs);
  }

  function addSpec() {
    updateField("specs", [...form.specs, { key: "", value: "" }]);
  }

  function removeSpec(index: number) {
    const specs = form.specs.filter((_, i) => i !== index);
    updateField("specs", specs.length > 0 ? specs : [{ key: "", value: "" }]);
  }

  async function uploadImage(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setUploading(true);
    setUploadError("");
    const newImages = [...form.images];
    for (let i = 0; i < files.length; i++) {
      try {
        const fd = new FormData();
        fd.append("file", files[i]);
        const res = await fetch("/api/upload", { method: "POST", body: fd });
        if (!res.ok) {
          const err = await res.json();
          throw new Error(err.error || "Upload failed");
        }
        const data = await res.json();
        if (data.url) newImages.push(data.url);
      } catch {
        setUploadError("Failed to upload: " + files[i].name);
      }
    }
    updateField("images", newImages);
    setUploading(false);
    if (fileRef.current) fileRef.current.value = "";
  }

  function removeImage(index: number) {
    updateField("images", form.images.filter((_, i) => i !== index));
  }

  async function saveProduct() {
    const payload = {
      nameEn: form.nameEn, nameZh: form.nameZh || undefined,
      nameAr: form.nameAr || undefined, category: form.category,
      price: form.price || undefined, description: form.description || undefined,
      features: form.features || undefined,
      specs: JSON.stringify(form.specs.filter((s) => s.key.trim())),
      images: JSON.stringify(form.images),
    };

    try {
      const url = editingId
        ? (await fetch("/api/admin/products", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: editingId, ...payload }) }))
        : (await fetch("/api/admin/products", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) }));
      if (url.ok) {
        setShowForm(false); setEditingId(null); setForm({ ...emptyForm });
        loadProducts();
      }
    } catch {}
  }

  async function deleteProduct(id: number) {
    if (!confirm("Delete this product?")) return;
    try {
      const res = await fetch(`/api/admin/products?id=${id}`, { method: "DELETE" });
      if (res.ok) loadProducts();
    } catch {}
  }

  if (loading) {
    return <div className="flex justify-center py-12"><RefreshCw className="h-6 w-6 animate-spin text-gray-400" /></div>;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">{t("products")}</h1>
        <button onClick={openAdd} className="flex items-center gap-1 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 transition-colors">
          <Plus className="h-4 w-4" /> {t("add_product")}
        </button>
      </div>

      {/* Product Form */}
      {showForm && (
        <div className="rounded-xl border border-gray-200 bg-white p-6 mb-6 space-y-6">
          <h2 className="text-lg font-bold text-gray-900">{editingId ? t("edit_product") : t("add_product")}</h2>

          {/* Basic Info */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">{t("form_basic_info")}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">{t('form_name_en')}</label>
                <input value={form.nameEn} onChange={(e) => updateField("nameEn", e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 outline-none" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">{t('form_name_zh')}</label>
                <input value={form.nameZh} onChange={(e) => updateField("nameZh", e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 outline-none" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">{t('form_name_ar')}</label>
                <input value={form.nameAr} onChange={(e) => updateField("nameAr", e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 outline-none" />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">{t('form_category')}</label>
                <select value={form.category} onChange={(e) => updateField("category", e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 outline-none">
                  {categories.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">{t('form_price')}</label>
                <input value={form.price} onChange={(e) => updateField("price", e.target.value)} placeholder="e.g. $50 - $120 / m²"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 outline-none" />
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">{t("form_description")}</h3>
            <textarea value={form.description} onChange={(e) => updateField("description", e.target.value)} rows={4} placeholder="Product description, key selling points..."
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 outline-none" />
          </div>

          {/* Features */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">{t("form_features")}</h3>
            <textarea value={form.features} onChange={(e) => updateField("features", e.target.value)} rows={3} placeholder="One feature per line&#10;e.g.:&#10;Fire-resistant core material&#10;Sound insulation up to 48dB&#10;5-year warranty"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 outline-none" />
            <p className="text-xs text-gray-400 mt-1">Each line will be displayed as a bullet point</p>
          </div>

          {/* Specifications */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">{t("form_specs")}</h3>
            <div className="space-y-2">
              {form.specs.map((spec, i) => (
                <div key={i} className="flex items-center gap-2">
                  <GripVertical className="h-4 w-4 text-gray-300 shrink-0" />
                  <input value={spec.key} onChange={(e) => updateSpec(i, "key", e.target.value)}
                    placeholder={t("form_param_name")} className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 outline-none" />
                  <input value={spec.value} onChange={(e) => updateSpec(i, "value", e.target.value)}
                    placeholder={t("form_param_value")} className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 outline-none" />
                  <button onClick={() => removeSpec(i)} className="p-1.5 text-red-500 hover:bg-red-50 rounded">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
            <button onClick={addSpec} className="mt-2 text-sm text-blue-700 hover:text-blue-800 font-medium">
              {t('form_add_param')}
            </button>
          </div>

          {/* Images */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">{t("form_images")}</h3>
            <div className="flex flex-wrap gap-3 mb-3">
              {form.images.map((img, i) => (
                <div key={i} className="relative group">
                  <img src={img} alt="" className="h-24 w-24 object-cover rounded-lg border border-gray-200" />
                  <button onClick={() => removeImage(i)}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
              <label className="flex h-24 w-24 cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-gray-300 hover:border-blue-400 transition-colors">
                {uploading ? (
                  <RefreshCw className="h-6 w-6 animate-spin text-gray-400" />
                ) : (
                  <>
                    <Upload className="h-6 w-6 text-gray-400" />
                    <span className="text-xs text-gray-500 mt-1">Click to upload</span>
                    <input ref={fileRef} type="file" accept="image/*" multiple onChange={uploadImage} className="hidden" />
                  </>
                )}
              </label>
            </div>
            <p className="text-xs text-gray-400">{t("form_click_upload")}</p>
              {uploadError && <p className="text-xs text-red-500 mt-2">{uploadError}</p>}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 pt-2 border-t border-gray-100">
            <button onClick={saveProduct} className="rounded-lg bg-blue-700 px-6 py-2 text-sm font-semibold text-white hover:bg-blue-800 transition-colors">
              {editingId ? "Update Product" : t("add_product")}
            </button>
            <button onClick={() => { setShowForm(false); setEditingId(null); }} className="rounded-lg border border-gray-300 px-6 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Product List */}
      {products.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <Package className="mx-auto h-8 w-8 mb-2 text-gray-300" />
          <p>{t('no_products_yet')} Click "{t("add_product")}" to create one.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((p: any) => (
            <div key={p.id} className="rounded-xl border border-gray-200 bg-white overflow-hidden hover:shadow-md transition-shadow">
              {(() => {
                let imgs: string[] = [];
                try { if (p.images) imgs = JSON.parse(p.images); } catch {}
                return imgs.length > 0 ? (
                  <img src={imgs[0]} alt={p.nameEn} className="w-full h-40 object-cover" />
                ) : (
                  <div className="w-full h-40 bg-gray-100 flex items-center justify-center">
                    <Package className="h-10 w-10 text-gray-300" />
                  </div>
                );
              })()}
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-gray-900">{p.nameEn}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{categories.find((c) => c.value === p.category)?.label || p.category}</p>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    <button onClick={() => openEdit(p)} className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors">
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button onClick={() => deleteProduct(p.id)} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                {p.price && <p className="text-sm font-medium text-blue-700 mt-1">{p.price}</p>}
                {p.description && <p className="text-xs text-gray-500 mt-2 line-clamp-2">{p.description}</p>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}