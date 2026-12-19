import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  download?: boolean;
  external?: boolean;
  className?: string;
  onClick?: () => void;
};

export function Button({
  href,
  children,
  variant = "primary",
  download,
  external,
  className,
  onClick,
}: ButtonProps) {
  const styles = cn(
    "inline-flex h-11 items-center justify-center gap-2 rounded-[10px] px-5 text-sm font-medium transition-colors duration-200",
    variant === "primary" && "bg-emerald text-onaccent hover:bg-accenthover",
    variant === "secondary" &&
      "border border-secondary/40 bg-transparent text-offwhite hover:border-mint hover:text-mint",
    variant === "ghost" && "px-0 text-mint hover:text-offwhite",
    className,
  );

  if (
    external ||
    download ||
    href.startsWith("http") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:")
  ) {
    return (
      <a
        href={href}
        className={styles}
        download={download}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={styles}
      onClick={(event) => {
        if (!onClick) return;
        event.preventDefault();
        onClick();
      }}
    >
      {children}
    </Link>
  );
}
