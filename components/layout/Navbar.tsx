"use client";

import { Moon, Sun } from "lucide-react";
import { navItems, site } from "@/data/portfolio";
import { cn } from "@/lib/cn";
import { useApp } from "@/components/providers/AppProviders";

export function Navbar() {
  const { t, locale, theme, tab, setTab, toggleLocale, toggleTheme } = useApp();

  return (
    <header className="sticky top-0 z-50 border-b border-secondary/20 bg-obsidian/95 backdrop-blur-md">
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-[80] focus:bg-forest focus:px-4 focus:py-2 focus:text-mint"
        onClick={(event) => {
          event.preventDefault();
          setTab("home");
        }}
      >
        {t.skip}
      </a>
      <div className="section-shell flex min-h-[84px] flex-col justify-center gap-3 py-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setTab("home")}
            className="text-sm text-offwhite"
            aria-label={site.name}
          >
            {locale === "fa" ? "فهیمه رشادتی" : site.name}
          </button>
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={toggleLocale}
              className="inline-flex h-10 items-center rounded-[10px] border border-secondary/35 px-3 text-sm text-offwhite"
              aria-label={t.controls.languageAria}
            >
              {t.controls.language}
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-secondary/35 text-offwhite"
              aria-label={theme === "dark" ? t.controls.themeToLight : t.controls.themeToDark}
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </div>

        <nav
          className="flex flex-wrap items-center justify-center gap-1 rounded-[22px] bg-forest px-2 py-1.5 lg:flex-nowrap lg:rounded-full"
          aria-label="Primary"
          role="tablist"
        >
          {navItems.map((item) => {
            const selected = tab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setTab(item.key)}
                className={cn(
                  "shrink-0 rounded-full px-3.5 py-2 text-sm transition-colors",
                  selected
                    ? "bg-navy font-semibold text-mint"
                    : "text-muted hover:text-offwhite",
                )}
              >
                {t.nav[item.key]}
              </button>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={toggleLocale}
            className="inline-flex h-10 items-center rounded-[10px] border border-secondary/35 px-3 text-sm text-offwhite transition-colors hover:border-mint hover:text-mint"
            aria-label={t.controls.languageAria}
          >
            {t.controls.language}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-secondary/35 text-offwhite transition-colors hover:border-mint hover:text-mint"
            aria-label={theme === "dark" ? t.controls.themeToLight : t.controls.themeToDark}
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </div>
    </header>
  );
}
