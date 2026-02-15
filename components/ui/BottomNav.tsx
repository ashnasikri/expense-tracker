"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/", label: "Home", emoji: "🏠" },
  { href: "/log", label: "Log", emoji: "✏️" },
  { href: "/budget", label: "Budget", emoji: "🎯" },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-cream-dark bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-[448px] items-center justify-around py-2">
        {tabs.map((tab) => {
          const active = pathname === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex flex-col items-center gap-0.5 rounded-xl px-5 py-1.5 text-xs font-bold transition-all ${
                active
                  ? "bg-lavender-50 text-lavender-500"
                  : "text-warm-gray hover:text-foreground"
              }`}
            >
              <span className="text-lg">{tab.emoji}</span>
              {tab.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
