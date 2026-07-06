"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Save, Loader2 } from "lucide-react";

export default function AdminAboutPage() {
  const [form, setForm] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/admin/settings").then((r) => r.ok && r.json()).then((data) => {
      if (data) setForm(data);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  async function handleSave() {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) { setSaved(true); setTimeout(() => setSaved(false), 2000); }
    } catch {}
    setSaving(false);
  }

  function F({ label, keyName, multiline }: any) {
    return (
      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">{label}</label>
        {multiline ? (
          <textarea value={form[keyName] || ""} onChange={(e) => setForm({ ...form, [keyName]: e.target.value })}
            rows={4}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 outline-none resize-y" />
        ) : (
          <input value={form[keyName] || ""} onChange={(e) => setForm({ ...form, [keyName]: e.target.value })}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 outline-none" />
        )}
      </div>
    );
  }

  if (loading) return <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-gray-400" /></div>;

  return (
    <div className="max-w-4xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">About Us Settings</h1>

      {/* Brief */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 mb-6">
        <h2 className="text-lg font-bold text-gray-900 mb-1">Company Brief</h2>
        <p className="text-xs text-gray-500 mb-4">Shown on the homepage. Keep it short.</p>
        <div className="space-y-3">
          <F label="English" keyName="aboutBriefEn" multiline />
          <F label="中文" keyName="aboutBriefZh" multiline />
          <F label="العربية" keyName="aboutBriefAr" multiline />
        </div>
      </div>

      {/* Introduction */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 mb-6">
        <h2 className="text-lg font-bold text-gray-900 mb-1">Company Introduction</h2>
        <p className="text-xs text-gray-500 mb-4">Shown on the About Us page. Detailed company description.</p>
        <div className="space-y-3">
          <F label="English" keyName="aboutIntroEn" multiline />
          <F label="中文" keyName="aboutIntroZh" multiline />
          <F label="العربية" keyName="aboutIntroAr" multiline />
        </div>
      </div>

      <button onClick={handleSave} disabled={saving}
        className="flex items-center gap-2 rounded-lg bg-blue-700 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-50 transition-colors">
        {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
        {saved ? "Saved!" : "Save Settings"}
      </button>
    </div>
  );
}
