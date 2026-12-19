"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { navItems, site } from "@/data/portfolio";
import { Logo } from "@/components/graphics/Logo";
import { cn } from "@/lib/cn";
import { useApp, type TabId } from "@/components/providers/AppProviders";

export function Navbar() {
  const { t, locale, theme, tab, setTab, toggleLocale, toggleTheme } = useApp();
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  function go(next: TabId) {
    setTab(next);
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-secondary/20 bg-obsidian/95 backdrop-blur-md">
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-[80] focus:bg-forest focus:px-4 focus:py-2 focus:text-mint"
        onClick={(event) => {
          event.preventDefault();
          go("home");
        }}
      >
        {t.skip}
      </a>
      <div className="section-shell flex min-h-[72px] items-center justify-between gap-3 lg:min-h-[84px]">
        <button
          type="button"
          onClick={() => go("home")}
          className="inline-flex items-center text-mint transition-transform duration-200 hover:scale-[1.04]"
          aria-label={site.name}
        >
          <Logo />
        </button>

        <nav
          className="hidden items-center gap-1 rounded-full bg-forest px-2 py-1.5 lg:flex"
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
                onClick={() => go(item.key)}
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

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            className="inline-flex h-10 min-w-[4.75rem] items-center justify-center overflow-hidden rounded-[10px] border border-secondary/35 px-3 text-sm text-offwhite transition-colors hover:border-mint hover:text-mint"
            aria-label={t.controls.languageAria}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={locale}
                initial={reduceMotion ? false : { opacity: 0, y: 8, rotateX: -70 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -8, rotateX: 70 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block"
              >
                {t.controls.language}
              </motion.span>
            </AnimatePresence>
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-secondary/35 text-offwhite transition-colors hover:border-mint hover:text-mint"
            aria-label={theme === "dark" ? t.controls.themeToLight : t.controls.themeToDark}
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-secondary/35 text-offwhite lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.controls.closeMenu : t.controls.openMenu}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="h-[calc(100dvh-72px)] border-t border-secondary/25 bg-obsidian px-5 py-6 lg:hidden"
          aria-label="Mobile"
        >
          <div className="flex flex-col gap-2">
            {navItems.map((item) => {
              const selected = tab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => go(item.key)}
                  aria-current={selected ? "page" : undefined}
                  className={cn(
                    "rounded-[12px] px-4 py-3 text-start text-lg transition-colors",
                    selected ? "bg-forest font-semibold text-mint" : "text-offwhite",
                  )}
                >
                  {t.nav[item.key]}
                </button>
              );
            })}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
