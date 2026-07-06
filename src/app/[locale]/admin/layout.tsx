"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { useRouter, usePathname } from "@/i18n/routing";
import Link from "next/link";
import { Package, MessageSquare, Video, Settings, LogOut, Menu, Building2 } from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const t = useTranslations("admin");
  const router = useRouter();
  const pathname = usePathname();
  const [authed, setAuthed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    if (!token) {
      router.push("/admin/login");
    } else {
      setAuthed(true);
    }
    setLoading(false);
  }, [router]);

  if (pathname?.endsWith("/admin/login")) {
    return <>{children}</>;
  }

  function handleLogout() {
    localStorage.removeItem("admin_token");
    router.push("/admin/login");
  }

  if (loading) return null;
  if (!authed) return null;

  const isActive = (path: string) => pathname?.includes(path);

  return (
    <div className="flex min-h-[70vh]">
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-gray-50 border-r border-gray-200 transform transition-transform lg:transform-none ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        <div className="p-4">
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-1">
            {t("dashboard")}
          </h2>
        </div>
        <nav className="space-y-1 px-3">
<Link href="/admin/settings" className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm ${isActive("/admin/settings") ? "bg-blue-100 text-blue-700 font-medium" : "text-gray-700 hover:bg-gray-100"}`}>
            <Settings className="h-4 w-4" />
            {t("settings")}
          </Link>
<Link href="/admin/videos" className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm ${isActive("/admin/videos") ? "bg-blue-100 text-blue-700 font-medium" : "text-gray-700 hover:bg-gray-100"}`}>
            <Video className="h-4 w-4" />
            {t("videos")}
          </Link>
<Link href="/admin/categories" className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm ${isActive("/admin/categories") ? "bg-blue-100 text-blue-700 font-medium" : "text-gray-700 hover:bg-gray-100"}`}>
            <Package className="h-4 w-4" />
            {t("categories")}
          </Link>
<Link href="/admin/products" className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm ${isActive("/admin/products") ? "bg-blue-100 text-blue-700 font-medium" : "text-gray-700 hover:bg-gray-100"}`}>
            <Package className="h-4 w-4" />
            {t("products")}
          </Link>
<Link href="/admin/inquiries" className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm ${isActive("/admin/inquiries") ? "bg-blue-100 text-blue-700 font-medium" : "text-gray-700 hover:bg-gray-100"}`}>
            <MessageSquare className="h-4 w-4" />
            {t("inquiries")}
          </Link>
<Link href="/admin/about" className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm ${isActive("/admin/about") ? "bg-blue-100 text-blue-700 font-medium" : "text-gray-700 hover:bg-gray-100"}`}>
            <Building2 className="h-4 w-4" />
            {t("about_settings")}
          </Link>
<Link href="/admin/contact" className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm ${isActive("/admin/contact") ? "bg-blue-100 text-blue-700 font-medium" : "text-gray-700 hover:bg-gray-100"}`}>
            <MessageSquare className="h-4 w-4" />
            {t("contact_settings")}
          </Link>
        </nav>
        <div className="absolute bottom-4 left-3 right-3">
          <button onClick={handleLogout} className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors">
            <LogOut className="h-4 w-4" />
            {t("logout")}
          </button>
        </div>
      </aside>

      <div className="flex-1 p-6">
        <button onClick={() => setSidebarOpen(true)} className="lg:hidden mb-4 rounded-md p-2 text-gray-700 hover:bg-gray-100">
          <Menu className="h-5 w-5" />
        </button>
        {children}
      </div>
    </div>
  );
}