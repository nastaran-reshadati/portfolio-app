"use client";

import { site } from "@/data/portfolio";
import { useApp } from "@/components/providers/AppProviders";

export function Footer() {
  const { t, locale } = useApp();

  return (
    <footer className="border-t border-secondary/25 bg-forest">
      <div className="section-shell flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">
          © 2026 {locale === "fa" ? "فهیمه رشادتی" : site.name}. {t.footer.location}
        </p>
        <p className="text-sm text-mint">{t.footer.role}</p>
      </div>
    </footer>
  );
}
