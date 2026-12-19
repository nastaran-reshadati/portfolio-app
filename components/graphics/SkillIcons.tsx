import type { ReactNode } from "react";
import { GithubIcon } from "@/components/graphics/SocialIcons";

type IconProps = {
  className?: string;
};

function Svg({
  className,
  children,
}: IconProps & { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      {children}
    </svg>
  );
}

export const skillLooks: Record<
  string,
  { background: string; color: string; mark: string }
> = {
  JavaScript: { background: "#F7DF1E", color: "#111111", mark: "JS" },
  TypeScript: { background: "#3178C6", color: "#ffffff", mark: "TS" },
  React: { background: "#20232A", color: "#61DAFB", mark: "" },
  "Next.js": { background: "#111111", color: "#ffffff", mark: "N" },
  HTML: { background: "#E44D26", color: "#ffffff", mark: "" },
  CSS: { background: "#1572B6", color: "#ffffff", mark: "" },
  "Material UI": { background: "#007FFF", color: "#ffffff", mark: "" },
  Zustand: { background: "#443E38", color: "#F6C453", mark: "" },
  "TanStack Query": { background: "#FF4154", color: "#ffffff", mark: "" },
  "AG Grid": { background: "#1B1F3B", color: "#55C2A2", mark: "" },
  i18next: { background: "#1F8A4C", color: "#ffffff", mark: "" },
  Git: { background: "#F05032", color: "#ffffff", mark: "" },
  GitHub: { background: "#24292F", color: "#ffffff", mark: "" },
  Postman: { background: "#FF6C37", color: "#ffffff", mark: "" },
  "SQL Server": { background: "#CC2927", color: "#ffffff", mark: "" },
  MongoDB: { background: "#116149", color: "#13AA52", mark: "" },
  "Node.js": { background: "#3C873A", color: "#ffffff", mark: "" },
  "Express.js": { background: "#2D2D2D", color: "#ffffff", mark: "Ex" },
  Linux: { background: "#F5C518", color: "#111111", mark: "" },
  "Oracle Database": { background: "#C74634", color: "#ffffff", mark: "" },
  "C# / .NET": { background: "#512BD4", color: "#ffffff", mark: "C#" },
};

const icons: Record<string, (props: IconProps) => ReactNode> = {
  React: ({ className }) => (
    <Svg className={className}>
      <circle cx="12" cy="12" r="1.7" fill="currentColor" />
      <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="currentColor" strokeWidth="1.5" />
      <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="currentColor" strokeWidth="1.5" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="currentColor" strokeWidth="1.5" transform="rotate(120 12 12)" />
    </Svg>
  ),
  HTML: ({ className }) => (
    <Svg className={className}>
      <path d="M5 4h14l-1.3 14.2L12 20.5 6.3 18.2 5 4Z" fill="currentColor" />
      <path d="M8.2 8h7.6M8.5 11.2h7M8.8 14.4h4.4" stroke="#E44D26" strokeWidth="1.5" strokeLinecap="round" />
    </Svg>
  ),
  CSS: ({ className }) => (
    <Svg className={className}>
      <path d="M5 4h14l-1.3 14.2L12 20.5 6.3 18.2 5 4Z" fill="currentColor" />
      <path d="M8.4 8.2h7.2l-.3 2.4H9.2l.3 2.3h5.5l-.4 3.1-2.6.8-2.6-.8-.2-1.5" stroke="#1572B6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ),
  "Material UI": ({ className }) => (
    <Svg className={className}>
      <path d="M4 16.5 12 4l8 12.5" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M7.2 16.5h9.6L12 9.2 7.2 16.5Z" fill="currentColor" />
    </Svg>
  ),
  Zustand: ({ className }) => (
    <Svg className={className}>
      <circle cx="12" cy="13" r="6.2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="8.2" cy="7.2" r="2.1" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="15.8" cy="7.2" r="2.1" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="10.2" cy="12.4" r="0.8" fill="currentColor" />
      <circle cx="13.8" cy="12.4" r="0.8" fill="currentColor" />
    </Svg>
  ),
  "TanStack Query": ({ className }) => (
    <Svg className={className}>
      <path d="M7 8.5c0-2 2.2-3.5 5-3.5s5 1.5 5 3.5-2.2 3.5-5 3.5-5-1.5-5-3.5Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M7 12v3.2c0 2 2.2 3.5 5 3.5s5-1.5 5-3.5V12" stroke="currentColor" strokeWidth="1.6" />
      <path d="M16.8 7.2 19 5.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </Svg>
  ),
  "AG Grid": ({ className }) => (
    <Svg className={className}>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3.5 9.5h17M3.5 14.5h17M9.5 4.5v15M14.5 4.5v15" stroke="currentColor" strokeWidth="1.5" />
    </Svg>
  ),
  i18next: ({ className }) => (
    <Svg className={className}>
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3.8 12h16.4M12 3.5c2.4 2.4 3.6 5.3 3.6 8.5S14.4 18.1 12 20.5C9.6 18.1 8.4 15.2 8.4 12S9.6 5.9 12 3.5Z" stroke="currentColor" strokeWidth="1.5" />
    </Svg>
  ),
  Git: ({ className }) => (
    <Svg className={className}>
      <circle cx="7" cy="7" r="2.1" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="7" cy="17" r="2.1" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17" cy="12" r="2.1" stroke="currentColor" strokeWidth="1.6" />
      <path d="M7 9.1v5.8M9 8.2 14.8 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </Svg>
  ),
  GitHub: ({ className }) => <GithubIcon className={className} />,
  Postman: ({ className }) => (
    <Svg className={className}>
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 13.5 15.8 8.8 13.2 16.2 11.4 13.4 8 13.5Z" fill="currentColor" />
    </Svg>
  ),
  "SQL Server": ({ className }) => (
    <Svg className={className}>
      <ellipse cx="12" cy="6.5" rx="7" ry="2.6" stroke="currentColor" strokeWidth="1.6" />
      <path d="M5 6.5v11c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6v-11" stroke="currentColor" strokeWidth="1.6" />
      <path d="M5 12c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6" stroke="currentColor" strokeWidth="1.5" />
    </Svg>
  ),
  MongoDB: ({ className }) => (
    <Svg className={className}>
      <path d="M12 3.5c2.8 3.2 4.2 6.2 4.2 9.1 0 3.3-1.8 5.8-4.2 7.9-2.4-2.1-4.2-4.6-4.2-7.9 0-2.9 1.4-5.9 4.2-9.1Z" fill="currentColor" />
      <path d="M12 8.2v10.4" stroke="#116149" strokeWidth="1.5" strokeLinecap="round" />
    </Svg>
  ),
  "Node.js": ({ className }) => (
    <Svg className={className}>
      <path d="M12 3.4 19.2 7.5v9L12 20.6 4.8 16.5v-9L12 3.4Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M9.2 14.8V9.4l5.6 5.2V9.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ),
  Linux: ({ className }) => (
    <Svg className={className}>
      <ellipse cx="12" cy="13.2" rx="5.2" ry="6.2" fill="currentColor" />
      <circle cx="10.2" cy="11.4" r="0.8" fill="#F5C518" />
      <circle cx="13.8" cy="11.4" r="0.8" fill="#F5C518" />
      <path d="M10.4 15.2c.6.6 2.6.6 3.2 0" stroke="#F5C518" strokeWidth="1.2" strokeLinecap="round" />
    </Svg>
  ),
  "Oracle Database": ({ className }) => (
    <Svg className={className}>
      <ellipse cx="12" cy="12" rx="8.5" ry="5.2" stroke="currentColor" strokeWidth="1.8" />
      <ellipse cx="12" cy="12" rx="4.4" ry="2.4" stroke="currentColor" strokeWidth="1.6" />
    </Svg>
  ),
};

export function SkillIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const look = skillLooks[name];
  const Icon = icons[name];

  if (look?.mark) {
    return (
      <span className={className} aria-hidden="true">
        {look.mark}
      </span>
    );
  }

  if (!Icon) {
    return (
      <Svg className={className}>
        <circle cx="12" cy="12" r="7" stroke="currentColor" strokeWidth="1.6" />
      </Svg>
    );
  }

  return <>{Icon({ className })}</>;
}
