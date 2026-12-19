"use client";

import { cn } from "@/lib/cn";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useApp } from "@/components/providers/AppProviders";

const trackStyles = {
  completed: "border-secondary/40 bg-navy",
  current: "border-emerald/50 bg-navy",
  future: "border-secondary/25 bg-obsidian",
} as const;

export function Learning() {
  const { t } = useApp();

  return (
    <section id="learning" className="scroll-mt-24 border-t border-secondary/25 bg-forest py-[72px] lg:py-28">
      <div className="section-shell">
        <Reveal>
          <SectionHeading
            eyebrow={t.learning.eyebrow}
            title={t.learning.title}
            intro={t.learning.intro}
          />
        </Reveal>

        <div className="relative mt-14">
          <div className="absolute top-6 right-8 left-8 hidden h-px bg-secondary/40 lg:block" />
          <div className="grid gap-5 lg:grid-cols-3">
            {t.learning.tracks.map((track, index) => (
              <Reveal key={track.id} delay={index * 0.08}>
                <article
                  className={cn(
                    "relative h-full rounded-[14px] border p-6",
                    trackStyles[track.id],
                  )}
                >
                  <span className="mb-5 hidden h-3 w-3 rounded-full border border-mint bg-obsidian lg:block" />
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mint">
                    {track.status}
                  </p>
                  <h3 className="mt-3 text-2xl text-offwhite">{track.label}</h3>
                  <ul className="mt-6 space-y-3">
                    {track.items.map((item) => (
                      <li
                        key={item}
                        className="border-b border-secondary/25 pb-3 text-sm text-offwhite/90 last:border-b-0"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
