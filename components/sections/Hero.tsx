"use client";

import Image from "next/image";
import { ArrowDown, Download, Mail } from "lucide-react";
import { site } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon, TelegramIcon } from "@/components/graphics/SocialIcons";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { useApp } from "@/components/providers/AppProviders";

export function Hero() {
  const { t, locale, setTab } = useApp();

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-12 pb-20 sm:pt-16 lg:min-h-[calc(100vh-120px)] lg:pb-24"
    >
      <div className="pointer-events-none absolute inset-0 site-grid opacity-70" />
      <div className="section-shell relative grid min-w-0 items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
        <Reveal eager className="order-2 min-w-0 lg:order-1">
          <p className="text-sm text-mint">{t.hero.greeting}</p>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted sm:tracking-[0.24em]">
            {t.hero.kicker}
          </p>
          <h1 className="mt-5 max-w-3xl text-[2rem] font-medium leading-[1.15] tracking-tight text-offwhite sm:text-5xl lg:text-[4.1rem]">
            {t.hero.headline.map((line, index) => (
              <span key={line} className="block text-balance">
                {index === t.hero.headline.length - 1 ? (
                  <span className="text-mint">{line}</span>
                ) : (
                  line
                )}
              </span>
            ))}
          </h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-muted sm:text-lg">
            {t.hero.supporting}
          </p>

          <ul className="mt-8 flex flex-wrap gap-2">
            {t.hero.roles.map((role) => (
              <li
                key={role}
                className="rounded-full border border-secondary/30 bg-navy px-3 py-1.5 text-sm text-offwhite"
              >
                {role}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href="#projects" onClick={() => setTab("projects")}>
              {t.hero.work}
              <ArrowDown size={16} />
            </Button>
            <Button href={site.cvPath} variant="secondary" download>
              {t.hero.cv}
              <Download size={16} />
            </Button>
            <Button href="#contact" variant="ghost" onClick={() => setTab("contact")}>
              {t.hero.contact}
              <Mail size={16} />
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-secondary/35 text-muted transition-colors hover:border-mint hover:text-mint"
              aria-label="GitHub"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-secondary/35 text-muted transition-colors hover:border-mint hover:text-mint"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a
              href={site.telegramHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-secondary/35 text-muted transition-colors hover:border-mint hover:text-mint"
              aria-label="Telegram"
            >
              <TelegramIcon className="h-4 w-4" />
            </a>
            <span className="text-sm text-muted">
              {locale === "fa" ? "تهران" : "Tehran"}
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.12} eager className="order-1 min-w-0 lg:order-2">
          <figure className="relative mx-auto w-full max-w-[280px] sm:max-w-[340px] lg:max-w-[440px]">
            <div className="overflow-hidden rounded-[24px] border border-secondary/40 bg-navy shadow-[0_18px_50px_rgba(32,36,61,0.35)]">
              <Image
                src={site.photo}
                alt={t.hero.photoAlt}
                width={880}
                height={1100}
                preload
                fetchPriority="high"
                sizes="(max-width: 640px) 280px, (max-width: 1024px) 340px, 440px"
                className="aspect-[4/5] h-auto w-full object-cover object-[center_18%]"
              />
            </div>
            <figcaption className="mt-3 text-center text-sm text-muted">
              {t.hero.photoCaption}
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
