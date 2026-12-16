"use client";

import { useEffect, useRef, useState } from "react";

interface MobileMenuProps {
  links: { href: string; label: string }[];
  cvUrl: string;
}

const MobileMenu = ({ links, cvUrl }: MobileMenuProps) => {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div ref={rootRef} className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className={`flex size-11 flex-col items-center justify-center gap-[5px] rounded-full border-2 border-ink transition-colors ${
          open ? "bg-accent" : "bg-white"
        }`}
      >
        <span
          className={`h-0.5 w-5 rounded-full bg-ink transition-transform ${
            open ? "translate-y-[7px] rotate-45" : ""
          }`}
        />
        <span
          className={`h-0.5 w-5 rounded-full bg-ink transition-opacity ${
            open ? "opacity-0" : ""
          }`}
        />
        <span
          className={`h-0.5 w-5 rounded-full bg-ink transition-transform ${
            open ? "-translate-y-[7px] -rotate-45" : ""
          }`}
        />
      </button>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="panel menu-in absolute inset-x-6 md:inset-x-8 top-[calc(100%-0.5rem)] z-40 flex flex-col gap-1 bg-white p-3"
        >
          {links.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={close}
              className="flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-2xl font-bold active:bg-blush"
            >
              {label}
              <span aria-hidden="true" className="text-xl text-ink-muted">
                →
              </span>
            </a>
          ))}
          <a
            href={cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
            className="mt-2 rounded-full border-2 border-ink bg-ink px-5 py-3.5 text-center text-lg font-bold text-white shadow-[4px_4px_0_var(--color-accent)]"
          >
            Download CV
          </a>
        </nav>
      )}
    </div>
  );
};

export default MobileMenu;
