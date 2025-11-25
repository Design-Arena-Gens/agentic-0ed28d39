import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const links = [
  { href: "/", label: "????????", emoji: "??" },
  { href: "/health", label: "????? ????????", emoji: "??" },
  { href: "/education", label: "??????? ????????", emoji: "??" },
  { href: "/entertainment", label: "???????", emoji: "??" },
  { href: "/productivity", label: "?????????", emoji: "??" }
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="hidden lg:block w-72 border-slate-200/60 dark:border-slate-800/60 border-l bg-[rgb(var(--card))]">
      <div className="p-4">
        <div className="card p-4 bg-gradient-to-br from-brand-50 to-white dark:from-slate-900 dark:to-slate-900/50">
          <div className="text-2xl font-extrabold">Hamuza</div>
          <div className="text-sm text-slate-500 dark:text-slate-400">
            ???? ?????? ?????????
          </div>
        </div>
      </div>
      <nav className="px-3 space-y-1">
        {links.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={[
                "flex items-center gap-3 rounded-xl px-3 py-2 transition-all",
                active
                  ? "bg-brand-600 text-white shadow-glow"
                  : "hover:bg-slate-100 dark:hover:bg-slate-800"
              ].join(" ")}
            >
              <span className="text-xl">{link.emoji}</span>
              <span className="font-medium">{link.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="p-4">
        <div className="card p-4">
          <div className="text-sm text-slate-500 dark:text-slate-400">
            ????? ?????
          </div>
          <div className="mt-2 font-semibold">???? ??? ????? ??????? ?</div>
        </div>
      </div>
    </aside>
  );
}

