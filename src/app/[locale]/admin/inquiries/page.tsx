"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { MessageSquare, Check, RefreshCw } from "lucide-react";

export default function AdminInquiriesPage() {
  const t = useTranslations("admin");
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadInquiries() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/inquiries");
      if (res.ok) {
        setInquiries(await res.json());
      }
    } catch {}
    setLoading(false);
  }

  useEffect(() => {
    loadInquiries();
  }, []);

  async function markRead(id: number) {
    try {
      const res = await fetch("/api/admin/inquiries", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (res.ok) {
        setInquiries(inquiries.map((i) => (i.id === id ? { ...i, read: true } : i)));
      }
    } catch {}
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <RefreshCw className="h-6 w-6 animate-spin text-gray-400" />
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">{t("inquiries")}</h1>
        <button onClick={loadInquiries} className="flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50">
          <RefreshCw className="h-3.5 w-3.5" />
          Refresh
        </button>
      </div>

      {inquiries.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <MessageSquare className="mx-auto h-8 w-8 mb-2 text-gray-300" />
          <p>{t("no_inquiries")}</p>
        </div>
      ) : (
        <div className="space-y-4">
          {inquiries.map((inquiry) => (
            <div
              key={inquiry.id}
              className={`rounded-xl border p-5 ${inquiry.read ? "border-gray-200 bg-white" : "border-blue-200 bg-blue-50"}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-medium text-gray-900">{inquiry.name}</p>
                    {!inquiry.read && (
                      <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">
                        New
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Phone:</span> {inquiry.phone}
                  </p>
                  {inquiry.email && (
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">Email:</span> {inquiry.email}
                    </p>
                  )}
                  {inquiry.product && (
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">Product:</span> {inquiry.product}
                    </p>
                  )}
                  <p className="mt-2 text-sm text-gray-700 whitespace-pre-wrap">
                    {inquiry.message}
                  </p>
                  <p className="mt-2 text-xs text-gray-400">
                    {new Date(inquiry.createdAt).toLocaleString()}
                  </p>
                </div>
                {!inquiry.read && (
                  <button
                    onClick={() => markRead(inquiry.id)}
                    className="flex items-center gap-1 rounded-lg border border-green-300 px-3 py-1.5 text-xs font-medium text-green-700 hover:bg-green-50 shrink-0"
                  >
                    <Check className="h-3.5 w-3.5" />
                    {t("mark_read")}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}