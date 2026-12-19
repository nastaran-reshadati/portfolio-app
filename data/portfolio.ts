export const site = {
  name: "Fahimeh Reshadati",
  shortName: "FR",
  title: "Front-End Developer | Software Engineer",
  location: "Tehran, Iran",
  experienceYears: "3+ years",
  github: "https://github.com/nastaran-reshadati",
  linkedin: "https://www.linkedin.com/in/nastaran-reshadati-570149199/",
  // Provided address. Spelling differs from the surname Reshadati.
  email: "nastaran.reshdati1376@gmail.com",
  phone: "09115085712",
  phoneHref: "tel:+989115085712",
  showPhone: false,
  telegram: "@nastaran_r1376",
  telegramHref: "https://t.me/nastaran_r1376",
  photo: "/images/fahimeh-reshadati.jpg",
  cvPath: "/Fahimeh-Reshadati-CV.pdf",
  cvPagePath: "/cv",
} as const;

export const navItems = [
  { href: "#home", key: "home" },
  { href: "#about", key: "about" },
  { href: "#experience", key: "experience" },
  { href: "#skills", key: "skills" },
  { href: "#projects", key: "projects" },
  { href: "#contact", key: "contact" },
] as const;
