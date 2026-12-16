import { contactEmail, cvUrl } from "@/utils/socialItems";

const facts = [
  {
    label: "Role",
    value: "Frontend Developer",
    detail: "Real-time, data-heavy UIs at LSports",
  },
  {
    label: "Experience",
    value: "5 years",
    detail: "LSports · Startup Booster · ironSource",
  },
  {
    label: "Core stack",
    value: "Angular · React · Next.js",
    detail: "Plus TypeScript, NgRx, RxJS, Nx",
  },
];

const AtAGlance = () => (
  <section
    aria-label="At a glance"
    className="mx-auto max-w-[1200px] px-6 pb-24 md:px-8"
  >
    <div className="panel grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-6 bg-white p-7">
      {facts.map(({ label, value, detail }) => (
        <div key={label} className="flex flex-col gap-1.5">
          <span className="eyebrow text-ink-muted">{label}</span>
          <strong className="font-display text-[22px] font-bold">{value}</strong>
          <span className="text-ink-soft">{detail}</span>
        </div>
      ))}
      <div className="flex flex-col justify-center gap-2.5">
        <a
          href={cvUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-2xl border-2 border-ink bg-accent p-3.5 text-center font-bold"
        >
          Download CV (PDF)
        </a>
        <a
          href={`mailto:${contactEmail}`}
          className="rounded-2xl border-2 border-ink p-3.5 text-center font-bold hover:text-grape"
        >
          Email me
        </a>
      </div>
    </div>
  </section>
);

export default AtAGlance;
