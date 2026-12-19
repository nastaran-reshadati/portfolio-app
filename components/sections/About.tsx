"use client";

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useApp } from "@/components/providers/AppProviders";

export function About() {
  const { t } = useApp();

  return (
    <section id="about" className="scroll-mt-24 border-t border-secondary/25 bg-forest py-[72px] lg:py-28">
      <div className="section-shell">
        <Reveal>
          <SectionHeading eyebrow={t.about.eyebrow} title={t.about.title} />
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal className="space-y-6 text-base leading-8 text-muted sm:text-lg sm:leading-9">
            {t.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="pt-2 text-xs leading-6 text-muted/80">
              {t.education.degree}
              {" · "}
              {t.education.school}
              {" · "}
              {t.education.period}
            </p>
          </Reveal>

          <div className="grid gap-4">
            {t.about.highlights.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <article className="rounded-[14px] border border-secondary/30 bg-navy p-6 transition-colors hover:border-mint/50">
                  <h3 className="text-xl text-offwhite">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
