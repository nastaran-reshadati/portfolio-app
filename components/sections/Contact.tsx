"use client";

import { FormEvent, useState } from "react";
import { Mail, Phone } from "lucide-react";
import { site } from "@/data/portfolio";
import { LinkedinIcon } from "@/components/graphics/SocialIcons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useApp } from "@/components/providers/AppProviders";

export function Contact() {
  const { t } = useApp();
  const [status, setStatus] = useState<"idle" | "ready">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name} <${email}>`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setStatus("ready");
  }

  return (
    <section id="contact" className="scroll-mt-24 py-[72px] lg:py-24">
      <div className="section-shell max-w-3xl">
        <Reveal>
          <SectionHeading
            eyebrow={t.contact.eyebrow}
            title={t.contact.title}
            intro={t.contact.supporting}
          />
        </Reveal>

        <Reveal className="mt-10">
          <form
            onSubmit={handleSubmit}
            className="rounded-[16px] border border-secondary/30 bg-forest p-6 sm:p-8"
          >
            <div className="grid gap-5">
              <label className="grid gap-2 text-sm text-offwhite">
                {t.contact.name}
                <input
                  required
                  name="name"
                  autoComplete="name"
                  className="h-11 rounded-[10px] border border-secondary/30 bg-obsidian px-3 text-offwhite outline-none transition-colors focus:border-mint"
                />
              </label>
              <label className="grid gap-2 text-sm text-offwhite">
                {t.contact.formEmail}
                <input
                  required
                  type="email"
                  name="email"
                  autoComplete="email"
                  className="h-11 rounded-[10px] border border-secondary/30 bg-obsidian px-3 text-offwhite outline-none transition-colors focus:border-mint"
                />
              </label>
              <label className="grid gap-2 text-sm text-offwhite">
                {t.contact.formMessage}
                <textarea
                  required
                  name="message"
                  rows={5}
                  className="rounded-[10px] border border-secondary/30 bg-obsidian px-3 py-3 text-offwhite outline-none transition-colors focus:border-mint"
                />
              </label>
            </div>
            <p className="mt-5 text-sm leading-7 text-muted">{t.contact.formNote}</p>
            <button
              type="submit"
              className="mt-6 inline-flex h-11 items-center rounded-[10px] bg-emerald px-5 text-sm font-medium text-onaccent transition-colors hover:bg-accenthover"
            >
              {t.contact.send}
            </button>
            {status === "ready" ? (
              <p className="mt-4 text-sm leading-6 text-mint" role="status">
                {t.contact.sent}
              </p>
            ) : null}
          </form>
        </Reveal>

        <Reveal className="mt-10 border-t border-secondary/30 pt-8">
          <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 text-offwhite transition-colors hover:text-mint"
            >
              <LinkedinIcon className="h-4 w-4 text-mint" />
              <span>{t.contact.linkedin}</span>
            </a>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2.5 break-all text-offwhite transition-colors hover:text-mint"
            >
              <Mail size={16} className="shrink-0 text-mint" />
              <span>{site.email}</span>
            </a>
            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-2.5 text-offwhite transition-colors hover:text-mint"
            >
              <Phone size={16} className="shrink-0 text-mint" />
              <span dir="ltr">{site.phone}</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
