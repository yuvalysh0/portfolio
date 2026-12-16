export const featuredProject = {
  badge: "Side project · Live",
  title: "Ligat Haal X",
  description:
    "An Israeli-football grid game: match players to clubs, share your board. Next.js with SSR, Prisma on Azure SQL, and weekly cron jobs keeping the data fresh.",
  tags: ["Next.js", "Tailwind", "Prisma", "Azure", "Vercel"],
  href: "https://www.ligathaalx.com/",
  cta: "Play it live ↗",
  image: {
    src: "/assets/images/ligat-haal/1.jpg",
    alt: "Ligat Haal X game grid",
  },
};

export const workItems: {
  eyebrow: string;
  title: string;
  description: string;
  color: string;
  tags?: string[];
  href?: string;
  cta?: string;
}[] = [
  {
    eyebrow: "ironSource (Unity) · 2021–23",
    title: "Alpha Package & release automation",
    description:
      "A Unity3D tool that made SDK integration and testing easier, plus an automated release pipeline with Jenkins and Fastlane.",
    tags: ["Unity3D", "Android", "iOS"],
    color: "bg-lilac",
  },
  {
    eyebrow: "Startup Booster · 2023–24",
    title: "Incharge payments",
    description:
      "Led the React frontend of a payment system, integrating methods like DTS and Multipass.",
    tags: ["React", "Next.js"],
    color: "bg-mint",
  },
  {
    eyebrow: "Startup Booster · 2023–24",
    title: "Hadassah Hospital platform",
    description:
      "Responsive layouts and dynamic accessibility features for a hospital web platform.",
    tags: ["React", "a11y"],
    color: "bg-butter",
  },
  {
    eyebrow: "Open source",
    title: "This website",
    description:
      "Next.js 16, React 19 and Tailwind. You're looking at it. Code is on GitHub.",
    href: "https://github.com/yuvalysh0/portfolio",
    cta: "View on GitHub →",
    color: "bg-white",
  },
];
