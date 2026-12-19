"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { navItems } from "@/data/portfolio";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { useApp } from "@/components/providers/AppProviders";

export function PortfolioView() {
  const { t, locale, tab, setTab } = useApp();
  const index = navItems.findIndex((item) => item.key === tab);
  const previous = index > 0 ? navItems[index - 1] : null;
  const next = navItems[index + 1] ?? null;
  const BackArrow = locale === "fa" ? ArrowRight : ArrowLeft;
  const ForwardArrow = locale === "fa" ? ArrowLeft : ArrowRight;

  return (
    <main className="min-h-[calc(100vh-168px)]">
      {tab === "home" ? <Hero /> : null}
      {tab === "about" ? <About /> : null}
      {tab === "experience" ? <Experience /> : null}
      {tab === "skills" ? <Skills /> : null}
      {tab === "projects" ? <Projects /> : null}
      {tab === "contact" ? <Contact /> : null}

      <div className="section-shell flex items-center justify-between gap-4 py-8">
        {previous ? (
          <button
            type="button"
            onClick={() => setTab(previous.key)}
            className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-mint"
          >
            <BackArrow size={16} className="text-mint" />
            <span>{t.controls.previous}</span>
            <span className="text-offwhite group-hover:text-mint">{t.nav[previous.key]}</span>
          </button>
        ) : (
          <span />
        )}
        {next ? (
          <button
            type="button"
            onClick={() => setTab(next.key)}
            className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-mint"
          >
            <span>{t.controls.next}</span>
            <span className="text-offwhite group-hover:text-mint">{t.nav[next.key]}</span>
            <ForwardArrow size={16} className="text-mint" />
          </button>
        ) : null}
      </div>
    </main>
  );
}
