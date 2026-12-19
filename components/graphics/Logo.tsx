import { cn } from "@/lib/cn";

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={cn("h-11 w-11 text-mint", className)}
      aria-hidden="true"
      focusable="false"
    >
      <rect
        x="1.5"
        y="1.5"
        width="45"
        height="45"
        rx="12"
        fill="currentColor"
        fillOpacity="0.12"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <text
        x="24"
        y="30.5"
        textAnchor="middle"
        fill="currentColor"
        fontSize="16"
        fontWeight="700"
        fontFamily="inherit"
        letterSpacing="-0.06em"
      >
        FR
      </text>
    </svg>
  );
}
