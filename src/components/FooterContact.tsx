"use client";

import { useState, useEffect } from "react";
import { useLocale } from "next-intl";
import { Mail, Phone, MapPin } from "lucide-react";

export default function FooterContact() {
  const locale = useLocale();
  const [config, setConfig] = useState<any>(null);

  useEffect(() => {
    fetch("/api/admin/settings").then((r) => r.ok && r.json()).then(setConfig).catch(() => {});
  }, []);

  const lang = locale === "zh" ? "Zh" : locale === "ar" ? "Ar" : "En";
  const address = config ? config["contactAddress" + lang] || "" : "";
  const phone = config?.contactPhone || "";
  const email = config?.contactEmail || "";

  if (!address && !phone && !email) {
    return (
      <ul className="space-y-3">
        <li className="flex items-start gap-2">
          <MapPin className="h-4 w-4 mt-0.5 text-gray-400 shrink-0" />
          <span className="text-sm text-gray-400">Riyadh, Saudi Arabia</span>
        </li>
        <li className="flex items-center gap-2">
          <Phone className="h-4 w-4 text-gray-400 shrink-0" />
          <span className="text-sm text-gray-400">+966 XX XXX XXXX</span>
        </li>
        <li className="flex items-center gap-2">
          <Mail className="h-4 w-4 text-gray-400 shrink-0" />
          <span className="text-sm text-gray-400">info@shiningpearl.com</span>
        </li>
      </ul>
    );
  }

  return (
    <ul className="space-y-3">
      {address && (
        <li className="flex items-start gap-2">
          <MapPin className="h-4 w-4 mt-0.5 text-gray-400 shrink-0" />
          <span className="text-sm text-gray-400">{address}</span>
        </li>
      )}
      {phone && (
        <li className="flex items-center gap-2">
          <Phone className="h-4 w-4 text-gray-400 shrink-0" />
          <span className="text-sm text-gray-400">{phone}</span>
        </li>
      )}
      {email && (
        <li className="flex items-center gap-2">
          <Mail className="h-4 w-4 text-gray-400 shrink-0" />
          <span className="text-sm text-gray-400">{email}</span>
        </li>
      )}
    </ul>
  );
}