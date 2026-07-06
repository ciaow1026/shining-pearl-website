"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Save, Loader2 } from "lucide-react";

export default function AdminContactPage() {
  const t = useTranslations("admin");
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

  if (loading) return <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-gray-400" /></div>;

  function F({ label, keyName }: any) {
    return (
      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">{label}</label>
        <input value={form[keyName] || ""} onChange={(e) => setForm({ ...form, [keyName]: e.target.value })}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 outline-none" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">{t("contact_settings")}</h1>

      <div className="rounded-xl border border-gray-200 bg-white p-6 mb-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Address</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <F label="English" keyName="contactAddressEn" />
          <F label="涓枃" keyName="contactAddressZh" />
          <F label="丕賱毓乇亘賷丞" keyName="contactAddressAr" />
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-6 mb-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Contact Details</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <F label="Phone" keyName="contactPhone" />
          <F label="Email" keyName="contactEmail" />
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-6 mb-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Working Hours</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <F label="English" keyName="contactHoursEn" />
          <F label="涓枃" keyName="contactHoursZh" />
          <F label="丕賱毓乇亘賷丞" keyName="contactHoursAr" />
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-6 mb-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Google Map</h2>
        <div>
          <F label="Map Embed URL" keyName="mapUrl" />
          <p className="text-xs text-gray-400 mt-1">Paste the full embed HTML or just the src URL. In Google Maps: Share (分享) &gt; Embed map (嵌入地图) &gt; copy the HTML code</p>
        </div>
      </div>

      <button onClick={handleSave} disabled={saving}
        className="flex items-center gap-2 rounded-lg bg-blue-700 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-50 transition-colors">
        {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
        {saved ? "Saved!" : "Save"}
      </button>
    </div>
  );
}
