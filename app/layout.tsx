import type { Metadata } from "next";
import { Geist_Mono, Manrope, Vazirmatn } from "next/font/google";
import "./globals.css";
import { site } from "@/data/portfolio";
import { AppProviders } from "@/components/providers/AppProviders";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazirmatn",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: {
    default: `${site.name} — ${site.title}`,
    template: `%s — ${site.name}`,
  },
  description:
    "Portfolio of Fahimeh Reshadati, a Front-End Developer and Software Engineer with more than three years of professional experience in React, Next.js, and TypeScript.",
  keywords: [
    "Fahimeh Reshadati",
    "Software Engineer",
    "Front-End Developer",
    "React",
    "Next.js",
    "TypeScript",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    title: `${site.name} — ${site.title}`,
    description:
      "Building digital experiences, understanding systems, and engineering better solutions.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.title}`,
    description:
      "Front-End Developer and Software Engineer with professional experience in React, Next.js, and TypeScript.",
  },
};

const themeScript = `(function(){try{var t=localStorage.getItem('fr-theme');var l=localStorage.getItem('fr-locale');var root=document.documentElement;if(t==='light'){root.classList.add('light');root.classList.remove('dark');}else{root.classList.add('dark');root.classList.remove('light');}if(l==='fa'){root.lang='fa';root.dir='rtl';}}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${manrope.variable} ${vazirmatn.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full bg-obsidian font-sans text-offwhite">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
