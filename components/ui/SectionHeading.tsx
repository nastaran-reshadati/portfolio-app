import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  intro?: string;
  centered?: boolean;
};

function splitTitle(title: string): [string, string | null] {
  const words = title.trim().split(/\s+/);
  if (words.length <= 1) return [title, null];
  const last = words.pop()!;
  return [words.join(" "), last];
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  centered = false,
}: SectionHeadingProps) {
  const [primary, accent] = splitTitle(title);

  return (
    <div className={cn("max-w-3xl", centered && "mx-auto text-center")}>
      <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-mint">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
        <span className="block text-offwhite">{primary}</span>
        {accent ? <span className="block text-secondary">{accent}</span> : null}
      </h2>
      {intro ? (
        <p
          className={cn(
            "mt-5 max-w-2xl text-base leading-8 text-muted sm:text-lg",
            centered && "mx-auto",
          )}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}
