"use client";

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useApp } from "@/components/providers/AppProviders";

export function Experience() {
  const { t } = useApp();

  return (
    <section id="experience" className="scroll-mt-24 py-[72px] lg:py-28">
      <div className="section-shell">
        <Reveal>
          <SectionHeading
            eyebrow={t.experience.eyebrow}
            title={t.experience.title}
            intro={t.experience.intro}
          />
        </Reveal>

        <div className="relative mt-14">
          <div className="absolute top-2 bottom-2 start-[11px] w-px bg-secondary/40 lg:start-[148px]" />

          {t.experience.roles.map((role) => (
            <Reveal key={role.company}>
              <article className="grid gap-6 lg:grid-cols-[148px_1fr]">
                <div className="ps-10 lg:ps-0">
                  <p className="font-mono text-sm text-mint">{role.start}</p>
                  <p className="mt-1 text-sm text-muted">{role.end}</p>
                </div>

                <div className="relative ps-10 lg:ps-12">
                  <span className="absolute top-2 start-[-5px] h-3 w-3 rounded-full border border-mint bg-obsidian lg:start-[-6px]" />
                  <div className="rounded-[14px] border border-secondary/30 bg-navy p-6 sm:p-8">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mint">
                      {role.company}
                    </p>
                    <h3 className="mt-3 text-2xl text-offwhite">{role.position}</h3>
                    <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
                      {role.summary}
                    </p>
                    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                      {role.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="border-s border-emerald/70 ps-3 text-sm leading-6 text-offwhite/90"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
