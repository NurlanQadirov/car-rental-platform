"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Building2,
  Car,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  Newspaper,
  Sparkles,
  Tags,
} from "lucide-react";
import { logout } from "@/app/admin/_actions/auth";

const groups = [
  {
    title: null,
    links: [{ href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true }],
  },
  {
    title: "Avtopark",
    links: [
      { href: "/admin/cars", label: "Avtomobillər", icon: Car, exact: false },
      { href: "/admin/categories", label: "Kateqoriyalar", icon: Tags, exact: false },
    ],
  },
  {
    title: "Məzmun",
    links: [
      { href: "/admin/blogs", label: "Bloq", icon: Newspaper, exact: false },
      { href: "/admin/services", label: "Xidmətlər", icon: Sparkles, exact: false },
      { href: "/admin/faqs", label: "FAQ", icon: HelpCircle, exact: false },
    ],
  },
  {
    title: "Tənzimləmələr",
    links: [
      { href: "/admin/company", label: "Şirkət məlumatları", icon: Building2, exact: false },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 shrink-0 bg-[#121212] border-r border-white/10 min-h-screen flex flex-col">
      <div className="px-6 py-6 border-b border-white/10">
        <span className="text-lg font-bold text-white">
          Rent<span className="text-[#D4AF37]">Car</span>
        </span>
        <p className="text-xs text-gray-500 mt-0.5">Admin Panel</p>
      </div>

      <nav className="flex-1 px-3 py-6 space-y-6 overflow-y-auto">
        {groups.map((group, groupIndex) => (
          <div key={group.title ?? groupIndex}>
            {group.title && (
              <p className="px-3 mb-2 text-[10px] font-semibold text-gray-600 uppercase tracking-[0.15em]">
                {group.title}
              </p>
            )}

            <div className="space-y-1">
              {group.links.map(({ href, label, icon: Icon, exact }) => {
                const active = exact ? pathname === href : pathname.startsWith(href);

                return (
                  <Link
                    key={href}
                    href={href}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      active
                        ? "bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/30"
                        : "text-gray-400 border border-transparent hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <Icon size={18} />
                    {label}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="px-3 py-6 border-t border-white/10">
        <form action={logout}>
          <button
            type="submit"
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-400 hover:bg-white/5 hover:text-white transition-colors"
          >
            <LogOut size={18} />
            Çıxış
          </button>
        </form>
      </div>
    </aside>
  );
}
