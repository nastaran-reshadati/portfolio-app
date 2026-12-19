"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useApp } from "@/components/providers/AppProviders";

export function Projects() {
  const { t } = useApp();
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section id="projects" className="py-[72px] lg:py-20">
      <div className="section-shell">
        <Reveal>
          <SectionHeading
            eyebrow={t.projects.eyebrow}
            title={t.projects.title}
            intro={t.projects.intro}
          />
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {t.projects.items.map((project, index) => {
            const open = openId === project.id;
            return (
              <Reveal key={project.id} delay={index * 0.06}>
                <article className="flex h-full flex-col rounded-[22px] border border-mint/45 bg-navy p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-3">
                    <span className="rounded-full bg-emerald/15 px-3 py-1 text-xs text-mint">
                      {project.category}
                    </span>
                    <span className="max-w-[42%] text-end text-xs leading-5 text-muted">
                      {project.status}
                    </span>
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold text-mint sm:text-[28px]">
                    {project.name}
                  </h3>
                  <p className="mt-2 text-sm text-muted">{project.role}</p>
                  <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
                    {project.description}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-secondary/35 px-3 py-1 text-xs text-muted"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="mt-6 inline-flex items-center gap-2 self-start text-sm font-semibold uppercase tracking-[0.14em] text-mint transition-colors hover:text-offwhite"
                    aria-expanded={open}
                    onClick={() => setOpenId(open ? null : project.id)}
                  >
                    {open ? t.projects.hideDetails : t.projects.showDetails}
                    <ArrowRight size={16} className="rtl:rotate-180" />
                  </button>
                  {open ? (
                    <ul className="mt-4 space-y-2 border-t border-secondary/25 pt-4">
                      {project.details.map((detail) => (
                        <li key={detail} className="text-sm leading-6 text-muted">
                          {detail}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
