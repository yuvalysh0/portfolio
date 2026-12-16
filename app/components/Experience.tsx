import { experience } from "@/utils/experience";
import AnimatedSection from "./layout/AnimatedSection";

const Experience = () => (
  <section
    aria-labelledby="journey-heading"
    className="mx-auto max-w-[1200px] px-6 py-24 md:px-8"
  >
    <AnimatedSection className="flex flex-col gap-7">
      <h2 id="journey-heading" className="eyebrow text-ink-muted">
        03 — The path so far
      </h2>
      <ol className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4">
        {experience.map(({ period, company, position, color }) => (
          <li
            key={company}
            className={`flex flex-col gap-1 border-t-4 pt-3.5 ${color}`}
          >
            <span className="eyebrow text-ink-muted">{period}</span>
            <strong className="font-display text-xl font-bold">{company}</strong>
            <span>{position}</span>
          </li>
        ))}
      </ol>
    </AnimatedSection>
  </section>
);

export default Experience;
