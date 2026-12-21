"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Compass,
  User,
  Mail,
  Palette,
  Armchair,
  Sun,
  Moon,
  Menu,
  X,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Home", icon: User },
  { href: "/travel-history", label: "My Travel History", icon: Compass },
  { href: "/diy-arts", label: "DIY Arts", icon: Palette },
  { href: "/interior-design", label: "Interior Design", icon: Armchair },
  { href: "/contact", label: "Contact", icon: Mail },
];

export default function Navbar() {
  const pathname = usePathname();
  const [theme, setTheme] = useState<"dark" | "light">("light");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
    const applySystemTheme = () => {
      try {
        const saved = window.localStorage.getItem("atlas-theme");
        if (saved === "light" || saved === "dark") return;
      } catch {}
      setTheme(systemTheme.matches ? "dark" : "light");
      document.documentElement.classList.toggle("dark", systemTheme.matches);
    };

    try {
      const saved = window.localStorage.getItem("atlas-theme");
      if (saved === "light" || saved === "dark") {
        setTheme(saved);
        document.documentElement.classList.toggle("dark", saved === "dark");
      } else {
        window.localStorage.removeItem("atlas-theme");
        applySystemTheme();
      }
    } catch {
      applySystemTheme();
    }

    systemTheme.addEventListener("change", applySystemTheme);
    return () => systemTheme.removeEventListener("change", applySystemTheme);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      window.localStorage.setItem("atlas-theme", next);
    } catch {}
  };

  return (
    <header className="sticky top-0 z-40 border-b border-atlas-border bg-atlas-base/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-5">
        <Link href="/" onClick={() => setMenuOpen(false)} className="flex min-w-0 items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 text-lg font-bold text-white shadow-md">
            SS
          </div>
          <div className="min-w-0">
            <div className="text-base font-bold tracking-tight text-atlas-ink group-hover:text-sky-500 transition-colors">
              Sowmya Shree
            </div>
            <div className="text-xs text-atlas-muted">
              Global mobility leader | Avid traveller ✈️ 🌍 ❄️
            </div>
          </div>
        </Link>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-atlas-borderStrong bg-atlas-card text-atlas-ink hover:border-sky-400 md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <div
          id="site-navigation"
          className={`${menuOpen ? "flex" : "hidden"} w-full min-w-0 flex-col gap-2 border-t border-atlas-border pt-3 md:flex md:w-auto md:flex-row md:items-center md:gap-2 md:border-0 md:pt-0`}
        >
          <nav
            aria-label="Main Navigation"
            className="flex min-w-0 flex-col gap-1 md:flex-row md:items-center md:gap-1.5"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition-all ${
                    isActive
                      ? "bg-sky-500/15 text-sky-600 dark:text-sky-400 border border-sky-500/40"
                      : "text-atlas-muted hover:bg-atlas-card hover:text-atlas-ink border border-transparent"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle Light or Dark Mode"
            title={
              theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"
            }
            className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-atlas-borderStrong bg-atlas-card px-3 py-2 text-xs font-semibold text-atlas-ink hover:border-sky-400 transition-colors"
          >
            {theme === "dark" ? (
              <>
                <Sun className="h-4 w-4 text-amber-400" />
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-indigo-600" />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
