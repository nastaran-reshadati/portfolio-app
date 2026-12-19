"use client";

import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { useApp } from "@/components/providers/AppProviders";

export function PortfolioView() {
  const { tab } = useApp();

  return (
    <main className="min-h-[calc(100vh-168px)]">
      {tab === "home" ? <Hero /> : null}
      {tab === "about" ? <About /> : null}
      {tab === "experience" ? <Experience /> : null}
      {tab === "skills" ? <Skills /> : null}
      {tab === "projects" ? <Projects /> : null}
      {tab === "contact" ? <Contact /> : null}
    </main>
  );
}
