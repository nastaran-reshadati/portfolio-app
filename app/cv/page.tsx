import type { Metadata } from "next";
import Link from "next/link";
import { CvDocumentLocale } from "@/components/cv/CvDocumentLocale";
import { content } from "@/data/content";
import { site } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Curriculum Vitae",
  description: "Curriculum vitae for Fahimeh Reshadati, Front-End Developer.",
};

export default function CvPage() {
  const about = content.en.about;
  const education = content.en.education;
  const experience = content.en.experience;
  const learning = content.en.learning;
  const skills = content.en.skills;

  return (
    <main lang="en" dir="ltr" className="min-h-screen bg-[#f7f5f2] text-left text-[#20243d]">
      <CvDocumentLocale />
      <div className="mx-auto max-w-3xl px-6 py-12">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#9a5428]">
          Curriculum Vitae
        </p>
        <h1 className="mt-3 text-4xl font-medium">{site.name}</h1>
        <p className="mt-2 text-lg">{site.title}</p>
        <p className="mt-1 text-sm text-neutral-600">
          {site.location} · {site.email}
        </p>
        <p className="mt-1 break-all text-sm text-neutral-600">
          {site.telegram} · {site.github} · {site.linkedin}
        </p>

        <section className="mt-10">
          <h2 className="text-xl font-medium">Profile</h2>
          <p className="mt-3 leading-7">{about.paragraphs[0]}</p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-medium">Experience</h2>
          {experience.roles.map((role) => (
            <div key={role.company} className="mt-3">
              <p className="font-medium">
                {role.position} · {role.company}
              </p>
              <p className="text-sm text-neutral-600">
                {role.start} — {role.end}
              </p>
              <p className="mt-2 leading-7">{role.summary}</p>
            </div>
          ))}
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-medium">Skills</h2>
          <ul className="mt-3 space-y-2">
            {skills.categories.map((category) => (
              <li key={category.id}>
                <span className="font-medium">{category.label}: </span>
                {category.items.join(", ")}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-medium">Learning</h2>
          <ul className="mt-3 space-y-2">
            {learning.tracks.map((track) => (
              <li key={track.id}>
                <span className="font-medium">{track.label}: </span>
                {track.items.join(", ")}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-medium">Education</h2>
          <p className="mt-3">
            {education.degree}
            <br />
            {education.school}
            <br />
            {education.period}
          </p>
        </section>

        <div className="mt-10 flex gap-4 text-sm">
          <Link href="/" className="text-[#9a5428] underline">
            Back to portfolio
          </Link>
          <a href={site.cvPath} className="text-[#9a5428] underline" download>
            Download PDF
          </a>
        </div>
      </div>
    </main>
  );
}
