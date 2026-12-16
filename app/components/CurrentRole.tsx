import { currentRole } from "@/utils/currentRole";
import Chip from "./Chip";
import SectionHeading from "./SectionHeading";
import AnimatedSection from "./layout/AnimatedSection";

const liveFeed = [
  { label: "event · market update", source: "signal store", dot: "bg-accent" },
  { label: "alert · threshold check", source: "rxjs pipe", dot: "bg-butter" },
  { label: "view · virtual scroll", source: "60 fps", dot: "bg-lilac-strong" },
];

const CurrentRole = () => (
  <section id="now" className="mx-auto max-w-[1200px] px-6 pb-28 md:px-8">
    <AnimatedSection className="flex flex-col gap-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          eyebrow={currentRole.eyebrow}
          title={currentRole.title}
        />
        <Chip>{currentRole.period}</Chip>
      </div>

      <div className="flex flex-wrap gap-7">
        <div className="panel flex min-w-0 flex-[1_1_560px] flex-col gap-5.5 bg-ink p-7 text-white md:p-9">
          <p className="font-display text-2xl leading-[1.25] font-bold md:text-[28px]">
            {currentRole.pitch}
          </p>
          <p className="text-[17px] leading-[1.6] text-night-text">
            {currentRole.description}
          </p>
          <div
            aria-hidden="true"
            className="flex flex-col gap-2.5 rounded-[20px] bg-night p-4.5 font-mono text-[13px] font-medium"
          >
            <div className="flex justify-between text-night-muted">
              <span>LIVE STREAM</span>
              <span className="text-night-live">● connected</span>
            </div>
            {liveFeed.map(({ label, source, dot }) => (
              <div
                key={label}
                className="flex items-center gap-2.5 rounded-xl bg-night-raised px-3 py-2.5"
              >
                <span className={`size-2 rounded-full ${dot}`} />
                <span className="flex-1">{label}</span>
                <span className="text-night-muted">{source}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-5">
          {currentRole.highlights.map(({ title, description, color }) => (
            <div key={title} className={`panel flex flex-col gap-2 p-6 ${color}`}>
              <strong className="font-display text-[22px] font-bold">
                {title}
              </strong>
              <span className="leading-normal">{description}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2.5">
        {currentRole.stack.map((tech) => (
          <Chip key={tech}>{tech}</Chip>
        ))}
      </div>
    </AnimatedSection>
  </section>
);

export default CurrentRole;
