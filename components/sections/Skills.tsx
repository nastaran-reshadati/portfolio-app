"use client";

import { useMemo, useState } from "react";
import { SkillIcon, skillLooks } from "@/components/graphics/SkillIcons";
import { cn } from "@/lib/cn";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useApp } from "@/components/providers/AppProviders";

export function Skills() {
  const { t } = useApp();
  const [activeId, setActiveId] = useState("all");
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const descriptions = t.skills.descriptions as Record<string, string>;

  const filters = [
    { id: "all", label: t.skills.all },
    ...t.skills.categories.map((category) => ({
      id: category.id,
      label: category.label,
    })),
  ];

  const skills = useMemo(() => {
    return t.skills.categories.flatMap((category) =>
      category.items.map((item) => ({
        id: `${category.id}-${item}`,
        name: item,
        categoryId: category.id,
        category: category.label,
        description: descriptions[item] ?? category.note,
      })),
    );
  }, [descriptions, t.skills.categories]);

  const visible =
    activeId === "all" ? skills : skills.filter((skill) => skill.categoryId === activeId);

  const activeNote =
    activeId === "all"
      ? null
      : (t.skills.categories.find((category) => category.id === activeId)?.note ?? null);

  const focused = skills.find((skill) => skill.name === activeSkill) ?? null;

  return (
    <section id="skills" className="skills-panel py-[64px] lg:py-20">
      <div className="section-shell">
        <Reveal>
          <SectionHeading
            eyebrow={t.skills.eyebrow}
            title={t.skills.title}
            intro={t.skills.intro}
            centered
          />
        </Reveal>

        <Reveal className="mt-8 flex justify-center">
          <div
            className="skills-filters inline-flex max-w-full flex-wrap justify-center gap-1.5 p-1.5"
            role="tablist"
            aria-label={t.skills.categoriesLabel}
          >
            {filters.map((filter) => {
              const selected = filter.id === activeId;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm transition-colors duration-200",
                    selected ? "skills-filter-active" : "skills-filter",
                  )}
                  onClick={() => {
                    setActiveId(filter.id);
                    setActiveSkill(null);
                  }}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {activeNote ? (
          <p className="skills-note mx-auto mt-4 max-w-2xl text-center text-sm leading-7">
            {activeNote}
          </p>
        ) : null}

        <div className="skills-cloud skills-cloud-uniform mx-auto mt-10 max-w-4xl">
          {visible.map((skill) => {
            const look = skillLooks[skill.name];
            const selected = activeSkill === skill.name;
            return (
              <button
                key={skill.id}
                type="button"
                className={cn(
                  "skills-bubble skills-bubble-uniform",
                  selected && "skills-bubble-active",
                )}
                style={{
                  background: look?.background,
                  color: look?.color,
                }}
                aria-pressed={selected}
                aria-label={`${skill.name}. ${skill.description}`}
                onClick={() =>
                  setActiveSkill((current) => (current === skill.name ? null : skill.name))
                }
              >
                <SkillIcon
                  name={skill.name}
                  className={
                    look?.mark
                      ? "text-[0.42em] font-bold leading-none tracking-tight"
                      : "h-[46%] w-[46%]"
                  }
                />
                <span className="skills-bubble-name">{skill.name}</span>
              </button>
            );
          })}
        </div>

        <p className="skills-detail mx-auto mt-6 min-h-12 max-w-xl text-center text-sm leading-7">
          {focused
            ? `${focused.name} — ${focused.category}. ${focused.description}`
            : t.skills.hint}
        </p>
      </div>
    </section>
  );
}
