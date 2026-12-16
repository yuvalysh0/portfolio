import { cvUrl } from "@/utils/socialItems";
import MobileMenu from "./MobileMenu";

const links = [
  { href: "#now", label: "Now" },
  { href: "#work", label: "Work" },
  { href: "#about", label: "Off the clock" },
  { href: "#contact", label: "Contact" },
];

const NavBar = () => (
  <header className="relative mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-6 py-5 md:px-8 lg:py-7">
    <a
      href="#top"
      className="flex items-center gap-2.5 font-display text-2xl font-extrabold hover:text-grape"
    >
      <span className="inline-flex size-10 items-center justify-center rounded-[14px] border-2 border-ink bg-accent text-xl text-ink">
        y
      </span>
      yuval.sh
    </a>

    <nav aria-label="Main" className="hidden items-center gap-2 lg:flex">
      {links.map(({ href, label }) => (
        <a
          key={href}
          href={href}
          className="nav-link rounded-full px-4 py-2.5 font-medium whitespace-nowrap outline-offset-2"
        >
          {label}
        </a>
      ))}
      <a
        href={cvUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full border-2 border-ink bg-ink px-5 py-2.5 font-bold whitespace-nowrap text-white transition-[translate,box-shadow] hover:-translate-y-0.5 hover:shadow-[3px_3px_0_var(--color-accent)]"
      >
        Download CV
      </a>
    </nav>

    <MobileMenu links={links} cvUrl={cvUrl} />
  </header>
);

export default NavBar;
