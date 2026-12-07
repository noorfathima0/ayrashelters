import {
  Crosshair,
  ArrowUpRight,
} from "lucide-react";

import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";

const qualityStandards = [
  {
    id: "Q.01",
    title: "Requirement Clarity",
    description:
      "Understanding the scope, expectations and individual requirements before moving forward.",
    category: "Understanding",
  },
  {
    id: "Q.02",
    title: "Thoughtful Planning",
    description:
      "Considering practical requirements, relevant details and the direction of the engagement.",
    category: "Preparation",
  },
  {
    id: "Q.03",
    title: "Systematic Execution",
    description:
      "Maintaining a structured approach to activities, coordination and meaningful progress.",
    category: "Process",
  },
  {
    id: "Q.04",
    title: "Attention to Detail",
    description:
      "Considering the individual elements that contribute to functionality, quality and the overall experience.",
    category: "Precision",
  },
  {
    id: "Q.05",
    title: "Transparent Coordination",
    description:
      "Encouraging clear communication and alignment around requirements, expectations and progress.",
    category: "Communication",
  },
  {
    id: "Q.06",
    title: "Outcome Alignment",
    description:
      "Reviewing the outcomes of the engagement in relation to its agreed requirements and objectives.",
    category: "Review",
  },
];

export function QualityStandard() {
  return (
    <Section
      id="quality-standard"
      className="scroll-mt-24 bg-#E7E3DC"
    >
      <Container>
        {/* Section identification */}
        <div className="flex items-center justify-between gap-4 border-y border-primary/15 py-4">
          <div className="flex items-center gap-3">
            <span className="size-2 shrink-0 bg-accent-dark" />
            <span className="text-eyebrow text-accent-dark">
              The Quality Standard
            </span>
          </div>
          <span className="shrink-0 text-[10px] tracking-widest text-secondary sm:text-xs">
            03 / OUR COMMITMENT
          </span>
        </div>

        {/* Editorial headline - kept large as requested */}
        <div className="grid items-end gap-8 py-10 md:py-14 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <p className="mb-5 text-[10px] uppercase tracking-[0.25em] text-accent-dark">
              The principle behind the process
            </p>
            <h2 className="font-heading text-[clamp(2.8rem,6vw,6.5rem)] font-semibold leading-[1.02] tracking-[-0.06em] text-primary">
              Quality is not
              <span className="block">
                an afterthought.
              </span>
              <span className="mt-2 block text-accent-dark">
                It is part of
              </span>
              <span className="block text-accent-dark">
                the process.
              </span>
            </h2>
          </div>

          <div className="max-w-sm lg:justify-self-end">
            <div className="mb-5 flex items-center gap-4">
              <div className="flex size-10 items-center justify-center rounded-full border border-primary/20">
                <Crosshair size={20} strokeWidth={1.1} aria-hidden="true" className="text-accent-dark" />
              </div>
              <span className="font-mono text-xs tracking-widest text-accent-dark">
                AYRA / QUALITY
              </span>
            </div>
            <p className="text-sm leading-relaxed text-secondary md:text-base">
              Quality begins with the way we think,
              the decisions we consider and the
              attention we bring to each stage
              of an engagement.
            </p>
          </div>
        </div>

        {/* Quality ledger - Compressed sizing */}
        <div className="border-t border-primary/25">
          
          {/* Desktop ledger header - reduced py */}
          <div className="hidden grid-cols-[0.35fr_1.1fr_1.4fr_0.65fr] gap-6 border-b border-primary/20 py-4 text-[10px] uppercase tracking-[0.2em] text-secondary lg:grid">
            <span>Reference</span>
            <span>Quality Principle</span>
            <span>Our Approach</span>
            <span className="text-right">Focus Area</span>
          </div>

          {/* Quality rows - reduced py and smaller typography */}
          {qualityStandards.map((standard) => (
            <article
              key={standard.id}
              className="group grid min-w-0 gap-3 border-b border-primary/15 py-5 transition-colors duration-300 hover:bg-white/35 md:py-6 lg:grid-cols-[0.35fr_1.1fr_1.4fr_0.65fr] lg:items-center lg:gap-6"
            >
              {/* Reference */}
              <div className="flex items-center justify-between gap-4 lg:block">
                <span className="font-mono text-[10px] tracking-widest text-accent-dark md:text-xs">
                  {standard.id}
                </span>
                <span className="text-[10px] uppercase tracking-widest text-secondary lg:hidden">
                  {standard.category}
                </span>
              </div>

              {/* Principle */}
              <h3 className="font-heading text-xl font-medium leading-tight tracking-tight text-primary transition-colors group-hover:text-accent-dark md:text-2xl">
                {standard.title}
              </h3>

              {/* Approach */}
              <p className="max-w-xl text-sm leading-relaxed text-secondary">
                {standard.description}
              </p>

              {/* Focus area */}
              <div className="hidden items-center justify-end gap-3 lg:flex">
                <span className="text-xs text-secondary">
                  {standard.category}
                </span>
                <ArrowUpRight
                  size={16}
                  strokeWidth={1.3}
                  aria-hidden="true"
                  className="shrink-0 text-accent-dark transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </div>
            </article>
          ))}
        </div>

        {/* Closing editorial statement - tightened */}
        <div className="mt-8 flex flex-col justify-between gap-4 border border-primary/15 p-5 md:flex-row md:items-center md:p-6">
          <div className="flex items-center gap-4">
            <span className="size-2 shrink-0 bg-accent-dark" />
            <span className="text-[10px] uppercase tracking-[0.2em] text-accent-dark">
              A continuous consideration
            </span>
          </div>
          <p className="font-heading text-lg font-medium tracking-tight text-primary md:text-xl">
            Quality is a consideration at every stage.
          </p>
        </div>
      </Container>
    </Section>
  );
}