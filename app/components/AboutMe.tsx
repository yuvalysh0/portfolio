import React from "react";
import { hobbies, type HobbyIcon } from "@/utils/aboutMe";
import SectionHeading from "./SectionHeading";
import AnimatedSection from "./layout/AnimatedSection";

const icons: Record<HobbyIcon, React.ReactNode> = {
  football: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7l4 3-1.5 4.5h-5L8 10z" />
    </>
  ),
  running: (
    <path d="M13 4a2 2 0 1 0 0.01 0M7 21l3-6 3 2v4M10 15l1-5 4 2 3 1M11 10l-3 1-2 3" />
  ),
  cat: (
    <>
      <path d="M5 20c0-6 2-9 7-9s7 3 7 9M6 12L5 4l4 3M18 12l1-8-4 3" />
      <circle cx="9.5" cy="15" r=".6" />
      <circle cx="14.5" cy="15" r=".6" />
    </>
  ),
  coffee: (
    <path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h2a2 2 0 0 1 0 4h-2M8 3v3M12 3v3" />
  ),
};

const AboutMe = () => (
  <section id="about" className="mx-auto max-w-[1200px] px-6 pt-4 pb-28 md:px-8">
    <AnimatedSection className="flex flex-col gap-8">
      <SectionHeading
        eyebrow="04 — Off the clock"
        title="The human behind the commits"
      />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-5">
        {hobbies.map(({ icon, title, description, color, tilt }) => (
          <div
            key={title}
            className={`panel flex flex-col gap-3 p-6 ${color} ${tilt}`}
          >
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              {icons[icon]}
            </svg>
            <strong className="font-display text-[22px] font-bold">{title}</strong>
            <span className="leading-normal">{description}</span>
          </div>
        ))}
      </div>
    </AnimatedSection>
  </section>
);

export default AboutMe;
