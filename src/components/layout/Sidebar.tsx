"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, CalendarDays, CheckSquare, FolderHeart, Gauge, KeyRound, Settings, Sparkles } from "lucide-react";

const items = [
  { href: "/dashboard", label: "오늘", icon: Gauge },
  { href: "/keywords", label: "키워드", icon: KeyRound },
  { href: "/vault", label: "보관함", icon: FolderHeart },
  { href: "/routines", label: "루틴", icon: CheckSquare },
  { href: "/calendar", label: "달력", icon: CalendarDays },
  { href: "/performance", label: "성과", icon: BarChart3 },
  { href: "/settings", label: "설정", icon: Settings }
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 hidden h-screen w-64 border-r border-line bg-white/85 px-4 py-5 shadow-soft backdrop-blur lg:block">
      <Link href="/dashboard" className="mb-8 flex items-center gap-3 px-2">
        <span className="grid h-10 w-10 place-items-center rounded-md bg-ink text-white">
          <Sparkles size={20} />
        </span>
        <span>
          <span className="block text-lg font-black">Ten Billion</span>
          <span className="text-xs font-bold text-slatewood">10B Vault</span>
        </span>
      </Link>
      <nav className="grid gap-1">
        {items.map((item) => {
          const active = pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-md px-3 py-3 text-sm font-bold transition ${
                active ? "bg-ink text-white" : "text-slatewood hover:bg-cloud hover:text-ink"
              }`}
            >
              <Icon size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
