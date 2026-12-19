"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";
import { content, type Locale } from "@/data/content";
import { navItems } from "@/data/portfolio";

type Theme = "dark" | "light";
export type TabId = (typeof navItems)[number]["key"];

const tabIds = navItems.map((item) => item.key);

function isTabId(value: string): value is TabId {
  return tabIds.includes(value as TabId);
}

type AppContextValue = {
  locale: Locale;
  theme: Theme;
  tab: TabId;
  t: (typeof content)[Locale];
  setLocale: (locale: Locale) => void;
  setTab: (tab: TabId) => void;
  toggleLocale: () => void;
  toggleTheme: () => void;
};

const AppContext = createContext<AppContextValue | null>(null);

function applyDocumentState(locale: Locale, theme: Theme) {
  const root = document.documentElement;
  root.lang = locale;
  root.dir = locale === "fa" ? "rtl" : "ltr";
  root.classList.toggle("light", theme === "light");
  root.classList.toggle("dark", theme === "dark");
  root.dataset.theme = theme;
}

function runLocaleTransition(update: () => void) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const doc = document as Document & {
    startViewTransition?: (callback: () => void) => void;
  };

  if (!reduceMotion && typeof doc.startViewTransition === "function") {
    doc.startViewTransition(() => {
      flushSync(update);
    });
    return;
  }

  update();
}

export function AppProviders({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [theme, setTheme] = useState<Theme>("dark");
  const [tab, setTabState] = useState<TabId>("home");

  useEffect(() => {
    const storedLocale = window.localStorage.getItem("fr-locale");
    const storedTheme = window.localStorage.getItem("fr-theme");
    const nextLocale = storedLocale === "fa" ? "fa" : "en";
    const nextTheme = storedTheme === "light" ? "light" : "dark";
    const hash = window.location.hash.replace("#", "");
    const nextTab = isTabId(hash) ? hash : "home";
    const frame = window.requestAnimationFrame(() => {
      setLocaleState(nextLocale);
      setTheme(nextTheme);
      setTabState(nextTab);
      if (window.location.pathname.startsWith("/cv")) {
        applyDocumentState("en", nextTheme);
        return;
      }
      applyDocumentState(nextLocale, nextTheme);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      setTabState(isTabId(hash) ? hash : "home");
      window.scrollTo({ top: 0, behavior: "auto" });
    };
    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("popstate", onHashChange);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("popstate", onHashChange);
    };
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      locale,
      theme,
      tab,
      t: content[locale],
      setTab: (nextTab) => {
        setTabState(nextTab);
        const nextHash = `#${nextTab}`;
        if (window.location.hash !== nextHash) {
          window.history.pushState(null, "", nextHash);
        }
        window.scrollTo({ top: 0, behavior: "auto" });
      },
      setLocale: (nextLocale) => {
        runLocaleTransition(() => {
          setLocaleState(nextLocale);
          window.localStorage.setItem("fr-locale", nextLocale);
          applyDocumentState(nextLocale, theme);
        });
      },
      toggleLocale: () => {
        const nextLocale = locale === "en" ? "fa" : "en";
        runLocaleTransition(() => {
          setLocaleState(nextLocale);
          window.localStorage.setItem("fr-locale", nextLocale);
          applyDocumentState(nextLocale, theme);
        });
      },
      toggleTheme: () => {
        const nextTheme = theme === "dark" ? "light" : "dark";
        setTheme(nextTheme);
        window.localStorage.setItem("fr-theme", nextTheme);
        applyDocumentState(locale, nextTheme);
      },
    }),
    [locale, theme, tab],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within AppProviders");
  }
  return context;
}
