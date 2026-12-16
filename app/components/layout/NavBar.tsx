import { cvUrl } from "@/utils/socialItems";

const links = [
  { href: "#now", label: "Now" },
  { href: "#work", label: "Work" },
  { href: "#about", label: "Off the clock" },
  { href: "#contact", label: "Contact" },
];

const NavBar = () => (
  <header className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 py-7 md:px-8">
    <a
      href="#top"
      className="flex items-center gap-2.5 font-display text-2xl font-extrabold hover:text-grape"
    >
      <span className="inline-flex size-10 items-center justify-center rounded-[14px] border-2 border-ink bg-accent text-xl text-ink">
        y
      </span>
      yuval.sh
    </a>
    <nav aria-label="Main" className="flex flex-wrap items-center gap-2">
      {links.map(({ href, label }) => (
        <a
          key={href}
          href={href}
          className="rounded-full px-4 py-2.5 font-medium hover:text-grape"
        >
          {label}
        </a>
      ))}
      <a
        href={cvUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full bg-ink px-5 py-2.5 font-bold text-white"
      >
        Download CV
      </a>
    </nav>
  </header>
);

export default NavBar;
