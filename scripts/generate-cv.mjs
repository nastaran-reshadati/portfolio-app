import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const lines = [
  "Fahimeh Reshadati",
  "Front-End Developer | Software Engineer",
  "Tehran, Iran",
  "",
  "GitHub: https://github.com/nastaran-reshadati",
  "LinkedIn: https://www.linkedin.com/in/nastaran-reshadati-570149199/",
  "Email: nastaran.reshdati1376@gmail.com",
  "Telegram: @nastaran_r1376",
  "",
  "Profile",
  "Front-End Developer with more than three years of professional experience,",
  "mainly working with React, Next.js, and TypeScript.",
  "",
  "Experience",
  "Front-End Developer, Dademan  |  July 2023 - Present",
  "Enterprise banking and risk management software systems.",
  "",
  "Education",
  "B.Sc. Software Engineering",
  "Islamic Azad University, Rasht Branch  |  2017 - 2021",
];

function escapePdf(text) {
  return text.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

const content = [
  "BT",
  "/F1 18 Tf",
  "50 740 Td",
  `(${escapePdf(lines[0])}) Tj`,
  "/F1 12 Tf",
  ...lines.slice(1).flatMap((line) => ["0 -20 Td", `(${escapePdf(line)}) Tj`]),
  "ET",
].join("\n");

const objects = [
  "<< /Type /Catalog /Pages 2 0 R >>",
  "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
  "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>",
  `<< /Length ${Buffer.byteLength(content)} >>\nstream\n${content}\nendstream`,
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
];

let pdf = "%PDF-1.4\n";
const offsets = [0];

objects.forEach((object, index) => {
  offsets.push(Buffer.byteLength(pdf));
  pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
});

const xrefStart = Buffer.byteLength(pdf);
pdf += `xref\n0 ${objects.length + 1}\n`;
pdf += "0000000000 65535 f \n";
offsets.slice(1).forEach((offset) => {
  pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
});
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

const out = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "Fahimeh-Reshadati-CV.pdf");
writeFileSync(out, pdf);
console.log(`Wrote ${out}`);
