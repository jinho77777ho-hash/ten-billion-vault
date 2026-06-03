"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, FolderHeart, Gauge, KeyRound, Settings } from "lucide-react";

const items = [
  { href: "/dashboard", label: "오늘", icon: Gauge },
  { href: "/keywords", label: "키워드", icon: KeyRound },
  { href: "/vault", label: "보관", icon: FolderHeart },
  { href: "/performance", label: "성과", icon: BarChart3 },
  { href: "/settings", label: "설정", icon: Settings }
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-20 grid grid-cols-5 border-t border-line bg-white/95 px-2 py-2 shadow-soft backdrop-blur lg:hidden">
      {items.map((item) => {
        const Icon = item.icon;
        const active = pathname.startsWith(item.href);
        return (
          <Link key={item.href} href={item.href} className={`grid justify-items-center gap-1 rounded-md py-2 text-[11px] font-bold ${active ? "text-ink" : "text-slatewood"}`}>
            <Icon size={19} strokeWidth={active ? 3 : 2} />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
