"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Video, Plus, Trash2, RefreshCw, Pencil } from "lucide-react";

export default function AdminVideosPage() {
  const t = useTranslations("admin");
  const [videos, setVideos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState({ titleEn: "", titleZh: "", titleAr: "", url: "", description: "", sortOrder: "0" });

  async function loadVideos() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/videos");
      if (res.ok) setVideos(await res.json());
    } catch {}
    setLoading(false);
  }

  useEffect(() => { loadVideos(); }, []);

  function openAdd() {
    setForm({ titleEn: "", titleZh: "", titleAr: "", url: "", description: "", sortOrder: "0" });
    setEditingId(null);
    setShowForm(true);
  }

  function openEdit(v: any) {
    setForm({
      titleEn: v.titleEn || "", titleZh: v.titleZh || "", titleAr: v.titleAr || "",
      url: v.url || "", description: v.description || "", sortOrder: String(v.sortOrder || 0),
    });
    setEditingId(v.id);
    setShowForm(true);
  }

  async function saveVideo() {
    const payload = {
      titleEn: form.titleEn, titleZh: form.titleZh || undefined,
      titleAr: form.titleAr || undefined, url: form.url,
      description: form.description || undefined, sortOrder: parseInt(form.sortOrder) || 0,
    };
    try {
      const url = editingId
        ? (await fetch("/api/admin/videos", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: editingId, ...payload }) }))
        : (await fetch("/api/admin/videos", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) }));
      if (url.ok) { setShowForm(false); setEditingId(null); loadVideos(); }
    } catch {}
  }

  async function deleteVideo(id: number) {
    if (!confirm("Delete?")) return;
    try {
      const res = await fetch("/api/admin/videos?id=" + id, { method: "DELETE" });
      if (res.ok) loadVideos();
    } catch {}
  }

  function getYouTubeEmbed(url: string): string | null {
    const match = url.match(/(?:youtube\.com|youtu\.be).*[?&]v=([a-zA-Z0-9_-]{11})/);
    return match ? "https://img.youtube.com/vi/" + match[1] + "/mqdefault.jpg" : null;
  }

  if (loading) return <div className="flex justify-center py-12"><RefreshCw className="h-6 w-6 animate-spin text-gray-400" /></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">{t("videos")}</h1>
        <button onClick={openAdd} className="flex items-center gap-1 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 transition-colors">
          <Plus className="h-4 w-4" /> {t("add_video")}
        </button>
      </div>

      {showForm && (
        <div className="rounded-xl border border-gray-200 bg-white p-6 mb-6 space-y-4">
          <h2 className="text-lg font-bold text-gray-900">{editingId ? "Edit" : t("add_video")}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">{t("video_title")} (EN) *</label>
              <input value={form.titleEn} onChange={(e) => setForm({ ...form, titleEn: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 outline-none" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">{t("video_title")} (中文)</label>
              <input value={form.titleZh} onChange={(e) => setForm({ ...form, titleZh: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 outline-none" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">{t("video_title")} (العربية)</label>
              <input value={form.titleAr} onChange={(e) => setForm({ ...form, titleAr: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 outline-none" />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-gray-600 mb-1">{t("video_url")} *</label>
              <input value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })}
                placeholder={t("video_url_placeholder")}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 outline-none" />
              <p className="text-xs text-gray-400 mt-1">{t("video_url_hint")}</p>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">{t("video_sort")}</label>
              <input type="number" value={form.sortOrder} onChange={(e) => setForm({ ...form, sortOrder: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 outline-none" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">{t("video_description")}</label>
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 outline-none" />
          </div>
          <div className="flex gap-3">
            <button onClick={saveVideo} className="rounded-lg bg-blue-700 px-6 py-2 text-sm font-semibold text-white hover:bg-blue-800 transition-colors">
              {editingId ? "Update" : t("add_video")}
            </button>
            <button onClick={() => { setShowForm(false); setEditingId(null); }} className="rounded-lg border border-gray-300 px-6 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
              Cancel
            </button>
          </div>
        </div>
      )}

      {videos.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <Video className="mx-auto h-8 w-8 mb-2 text-gray-300" />
          <p>{t("no_videos")}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {videos.map((v: any) => {
            const thumb = getYouTubeEmbed(v.url);
            return (
              <div key={v.id} className="rounded-xl border border-gray-200 bg-white overflow-hidden hover:shadow-md transition-shadow">
                <a href={v.url} target="_blank" rel="noopener noreferrer" className="block">
                  {thumb ? (
                    <img src={thumb} alt={v.titleEn} className="w-full h-44 object-cover" />
                  ) : (
                    <div className="w-full h-44 bg-gray-800 flex items-center justify-center">
                      <Video className="h-12 w-12 text-gray-400" />
                    </div>
                  )}
                </a>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-medium text-gray-900">{v.titleEn}</p>
                      {v.description && <p className="text-xs text-gray-500 mt-1 line-clamp-2">{v.description}</p>}
                    </div>
                    <div className="flex gap-1 shrink-0">
                      <button onClick={() => openEdit(v)} className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded">
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button onClick={() => deleteVideo(v.id)} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 mt-2">Sort: {v.sortOrder}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
