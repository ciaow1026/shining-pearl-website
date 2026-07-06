"use client";

import { useState, useEffect } from "react";
import { useLocale } from "next-intl";
import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";

export default function ContactInfo() {
  const locale = useLocale();
  const [config, setConfig] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/settings").then((r) => r.ok && r.json()).then((data) => {
      setConfig(data);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return null;

  const lang = locale === "zh" ? "Zh" : locale === "ar" ? "Ar" : "En";
  const address = config ? config["contactAddress" + lang] || "" : "";
  const phone = config?.contactPhone || "";
  const email = config?.contactEmail || "";
  const hours = config ? config["contactHours" + lang] || "" : "";
  const mapUrl = config?.mapUrl || "";
  // Extract src URL from Google Maps embed HTML if user pasted the full code
  let embedUrl = mapUrl;
  const iframeMatch = mapUrl.match(/src="([^"]+)"/);
  if (iframeMatch) embedUrl = iframeMatch[1];
  // Ensure the URL starts with https
  if (embedUrl && !embedUrl.startsWith("http")) embedUrl = "https://" + embedUrl;

  const items = [
    { icon: MapPin, label: locale === "zh" ? "地址" : locale === "ar" ? "العنوان" : "Address", value: address },
    { icon: Phone, label: locale === "zh" ? "电话" : locale === "ar" ? "الهاتف" : "Phone", value: phone },
    { icon: Mail, label: "Email", value: email },
    { icon: Clock, label: locale === "zh" ? "工作时间" : locale === "ar" ? "ساعات العمل" : "Working Hours", value: hours },
  ];

  return (
    <>
      <div className="space-y-6 mb-8">
        {items.map((item, i) => (
          <div key={i} className="flex items-start gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-700 shrink-0">
              <item.icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-gray-500">{item.label}</p>
              <p className="text-sm font-medium text-gray-900">{item.value}</p>
            </div>
          </div>
        ))}
      </div>

      {mapUrl && (
        <div className="mt-8">
          <h3 className="text-lg font-bold text-gray-900 mb-4">
            {locale === "zh" ? "工厂位置" : locale === "ar" ? "موقع المصنع" : "Factory Location"}
          </h3>
          <div className="rounded-xl overflow-hidden border border-gray-200">
            <iframe
              src={embedUrl}
              width="100%"
              height="400"
              style={{ border: 0, borderRadius: "12px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="origin"
              title="Factory Location"
            />
          </div>
          <a href={embedUrl.replace("embed", "q")} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm text-blue-700 hover:underline mt-2">
            <ExternalLink className="h-3.5 w-3.5" />
            {locale === "zh" ? "在 Google Maps 中打开" : locale === "ar" ? "فتح في Google Maps" : "Open in Google Maps"}
          </a>
        </div>
      )}
    </>
  );
}
