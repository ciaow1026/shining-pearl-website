"use client";

import { useState, useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { Package, Plus, Trash2, RefreshCw, Pencil, ChevronRight, Upload, X, GripVertical } from "lucide-react";

export default function AdminCategoriesPage() {
  const t = useTranslations("admin");
  const [cats, setCats] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState<any>({ nameEn: "", nameZh: "", nameAr: "", parentId: "", order: "0", descriptionEn: "", descriptionZh: "", descriptionAr: "", specs: [{ key: "", value: "" }], image: "" });

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/categories");
      if (res.ok) setCats(await res.json());
    } catch {}
    setLoading(false);
  }
  useEffect(() => { load(); }, []);

  function openAdd() { setForm({ nameEn: "", nameZh: "", nameAr: "", parentId: "", order: "0", descriptionEn: "", descriptionZh: "", descriptionAr: "", specs: [{ key: "", value: "" }], image: "" }); setEditingId(null); setShowForm(true); }
  function openEdit(c: any) {
    let specs = [{ key: "", value: "" }];
    try { if (c.specs) specs = JSON.parse(c.specs); } catch {}
    setForm({ nameEn: c.nameEn || "", nameZh: c.nameZh || "", nameAr: c.nameAr || "", parentId: String(c.parentId || ""), order: String(c.order || 0), descriptionEn: c.descriptionEn || "", descriptionZh: c.descriptionZh || "", descriptionAr: c.descriptionAr || "", specs: specs.length > 0 ? specs : [{ key: "", value: "" }], image: c.image || "" });
    setEditingId(c.id); setShowForm(true);
  }

  async function save() {
    const payload: any = {
      nameEn: form.nameEn, nameZh: form.nameZh, nameAr: form.nameAr,
      order: parseInt(form.order) || 0, image: form.image || undefined,
      descriptionEn: form.descriptionEn || undefined, descriptionZh: form.descriptionZh || undefined, descriptionAr: form.descriptionAr || undefined,
      specs: JSON.stringify(form.specs.filter((s: any) => s.key.trim())),
    };
    if (form.parentId) payload.parentId = parseInt(form.parentId);
    else payload.parentId = null;
    try {
      const res = editingId
        ? await fetch("/api/admin/categories", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: editingId, ...payload }) })
        : await fetch("/api/admin/categories", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (res.ok) { setShowForm(false); setEditingId(null); load(); }
    } catch {}
  }

  async function del(id: number) { if (!confirm("Delete?")) return; try { await fetch("/api/admin/categories?id=" + id, { method: "DELETE" }); load(); } catch {} }

  async function uploadImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]; if (!file) return;
    setUploading(true);
    try { const fd = new FormData(); fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json(); if (data.url) setForm({ ...form, image: data.url });
    } catch {} finally { setUploading(false); if (fileRef.current) fileRef.current.value = ""; }
  }

  const parents = cats.filter((c: any) => !c.parentId).sort((a: any, b: any) => a.order - b.order);
  const getChildren = (pid: number) => cats.filter((c: any) => c.parentId === pid).sort((a: any, b: any) => a.order - b.order);

  if (loading) return <div className="flex justify-center py-12"><RefreshCw className="h-6 w-6 animate-spin text-gray-400" /></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">{t("categories")}</h1>
        <button onClick={openAdd} className="flex items-center gap-1 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"><Plus className="h-4 w-4" /> {t("add_product")}</button>
      </div>

      {showForm && (
        <div className="rounded-xl border border-gray-200 bg-white p-6 mb-6 space-y-5">
          <h2 className="text-lg font-bold text-gray-900">{editingId ? "Edit" : "Add"} {t("categories")}</h2>

          {/* Basic Info */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Basic Info</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div><label className="block text-xs font-medium text-gray-600 mb-1">Name (English) *</label><input value={form.nameEn} onChange={(e) => setForm({ ...form, nameEn: e.target.value })} className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 outline-none" /></div>
              <div><label className="block text-xs font-medium text-gray-600 mb-1">Name (中文)</label><input value={form.nameZh} onChange={(e) => setForm({ ...form, nameZh: e.target.value })} className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 outline-none" /></div>
              <div><label className="block text-xs font-medium text-gray-600 mb-1">Name (العربية)</label><input value={form.nameAr} onChange={(e) => setForm({ ...form, nameAr: e.target.value })} className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 outline-none" /></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3">
              <div><label className="block text-xs font-medium text-gray-600 mb-1">Parent Category</label><select value={form.parentId} onChange={(e) => setForm({ ...form, parentId: e.target.value })} className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 outline-none"><option value="">-- Top Level --</option>{parents.map((p: any) => <option key={p.id} value={p.id}>{p.nameEn}</option>)}</select></div>
              <div><label className="block text-xs font-medium text-gray-600 mb-1">Sort Order</label><input type="number" value={form.order} onChange={(e) => setForm({ ...form, order: e.target.value })} className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 outline-none" /></div>
            </div>
          </div>

          {/* Image */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Category Image</h3>
            <div className="flex items-center gap-3">
              {form.image && <div className="relative"><img src={form.image} alt="" className="h-24 w-24 object-cover rounded-lg border" /><button onClick={() => setForm({ ...form, image: "" })} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-0.5"><X className="h-3.5 w-3.5" /></button></div>}
              <label className="flex h-24 w-24 cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-gray-300 hover:border-blue-400">
                {uploading ? <RefreshCw className="h-6 w-6 animate-spin text-gray-400" /> : <><Upload className="h-6 w-6 text-gray-400" /><input ref={fileRef} type="file" accept="image/*" onChange={uploadImage} className="hidden" /></>}
              </label>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Description</h3>
            <div className="space-y-3">
              <div><label className="block text-xs font-medium text-gray-600 mb-1">English</label><textarea value={form.descriptionEn} onChange={(e) => setForm({ ...form, descriptionEn: e.target.value })} rows={2} className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 outline-none" /></div>
              <div><label className="block text-xs font-medium text-gray-600 mb-1">中文</label><textarea value={form.descriptionZh} onChange={(e) => setForm({ ...form, descriptionZh: e.target.value })} rows={2} className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 outline-none" /></div>
              <div><label className="block text-xs font-medium text-gray-600 mb-1">العربية</label><textarea value={form.descriptionAr} onChange={(e) => setForm({ ...form, descriptionAr: e.target.value })} rows={2} className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 outline-none" /></div>
            </div>
          </div>

          {/* Specs */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Specifications</h3>
            <div className="space-y-2">
              {form.specs.map((spec: any, i: number) => (
                <div key={i} className="flex items-center gap-2">
                  <GripVertical className="h-4 w-4 text-gray-300 shrink-0" />
                  <input value={spec.key} onChange={(e) => { const s = [...form.specs]; s[i] = { ...s[i], key: e.target.value }; setForm({ ...form, specs: s }); }} placeholder={t("form_param_name")} className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 outline-none" />
                  <input value={spec.value} onChange={(e) => { const s = [...form.specs]; s[i] = { ...s[i], value: e.target.value }; setForm({ ...form, specs: s }); }} placeholder={t("form_param_value")} className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 outline-none" />
                  <button onClick={() => { const s = form.specs.filter((_: any, j: number) => j !== i); setForm({ ...form, specs: s.length > 0 ? s : [{ key: "", value: "" }] }); }} className="p-1.5 text-red-500 hover:bg-red-50 rounded"><Trash2 className="h-4 w-4" /></button>
                </div>
              ))}
            </div>
            <button onClick={() => setForm({ ...form, specs: [...form.specs, { key: "", value: "" }] })} className="mt-2 text-sm text-blue-700 hover:text-blue-800 font-medium">{t("form_add_param")}</button>
          </div>

          <div className="flex gap-3 pt-2 border-t border-gray-100">
            <button onClick={save} className="rounded-lg bg-blue-700 px-6 py-2 text-sm font-semibold text-white hover:bg-blue-800">{editingId ? "Update" : t("add_product")}</button>
            <button onClick={() => { setShowForm(false); setEditingId(null); }} className="rounded-lg border border-gray-300 px-6 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">{t("form_cancel")}</button>
          </div>
        </div>
      )}

      {/* Tree View */}
      {parents.length === 0 ? (
        <div className="text-center py-12 text-gray-500"><Package className="mx-auto h-8 w-8 mb-2 text-gray-300" /><p>{t("no_products_yet")}</p></div>
      ) : (
        <div className="space-y-4">
          {parents.map((p: any) => {
            const children = getChildren(p.id);
            return (
              <div key={p.id} className="rounded-xl border border-gray-200 bg-white overflow-hidden">
                <div className="flex items-center justify-between px-5 py-4 bg-gray-50 border-b border-gray-200">
                  <div className="flex items-center gap-3">
                    {p.image && <img src={p.image} alt="" className="h-10 w-10 rounded-lg object-cover" />}
                    <div><p className="font-bold text-gray-900">{p.nameEn}</p><p className="text-xs text-gray-500">{p.nameZh} / {p.nameAr}</p></div>
                  </div>
                  <div className="flex gap-1"><button onClick={() => openEdit(p)} className="p-1.5 text-gray-400 hover:text-blue-600 rounded"><Pencil className="h-4 w-4" /></button><button onClick={() => del(p.id)} className="p-1.5 text-gray-400 hover:text-red-600 rounded"><Trash2 className="h-4 w-4" /></button></div>
                </div>
                {children.length > 0 ? (
                  <div className="divide-y divide-gray-100">
                    {children.map((c: any) => (
                      <div key={c.id} className="flex items-center justify-between px-5 py-3 pl-10">
                        <div className="flex items-center gap-2">
                          <ChevronRight className="h-3.5 w-3.5 text-gray-300" />
                          {c.image && <img src={c.image} alt="" className="h-8 w-8 rounded object-cover" />}
                          <div><p className="text-sm font-medium text-gray-900">{c.nameEn}</p><p className="text-xs text-gray-400">{c.nameZh} / {c.nameAr}</p></div>
                        </div>
                        <div className="flex gap-1"><button onClick={() => openEdit(c)} className="p-1.5 text-gray-400 hover:text-blue-600 rounded"><Pencil className="h-3.5 w-3.5" /></button><button onClick={() => del(c.id)} className="p-1.5 text-gray-400 hover:text-red-600 rounded"><Trash2 className="h-3.5 w-3.5" /></button></div>
                      </div>
                    ))}
                  </div>
                ) : <div className="px-5 py-3 pl-10 text-xs text-gray-400">No sub-categories</div>}
                <button onClick={() => { openAdd(); setForm({ ...form, parentId: String(p.id) }); }} className="w-full px-5 py-2 text-xs text-blue-700 hover:bg-blue-50 text-left pl-10">+ Add sub-category</button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
