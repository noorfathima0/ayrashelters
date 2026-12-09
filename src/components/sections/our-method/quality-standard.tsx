import {
  Crosshair,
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
      // ✅ Fixed invalid background class & reduced default section padding
      className="scroll-mt-20 bg-[#E7E3DC] py-10 md:py-14"
    >
      <Container>
        {/* Section identification */}
        <div className="flex items-center justify-between gap-3 border-y border-primary/15 py-3 sm:py-4">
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

        {/* Editorial headline */}
        <div className="grid items-end gap-6 py-8 md:gap-8 md:py-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-12">
          <div>
            <p className="mb-3 text-[10px] uppercase tracking-[0.25em] text-accent-dark sm:mb-4">
              The principle behind the process
            </p>
            {/* ✅ Massively reduced clamp max from 6.5rem to 4.5rem */}
            <h2 className="font-heading text-[clamp(2.25rem,4.5vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-primary text-balance">
              Quality is not
              <span className="block">
                an afterthought.
              </span>
              <span className="mt-1 block text-accent-dark sm:mt-2">
                It is part of the process.
              </span>
            </h2>
          </div>

          <div className="max-w-sm lg:justify-self-end">
            <div className="mb-4 flex items-center gap-3 sm:gap-4">
              <div className="flex size-9 items-center justify-center rounded-full border border-primary/20 sm:size-10">
                <Crosshair size={18} strokeWidth={1.1} aria-hidden="true" className="text-accent-dark" />
              </div>
              <span className="font-mono text-[10px] tracking-widest text-accent-dark sm:text-xs">
                AYRA / QUALITY
              </span>
            </div>
            <p className="text-sm leading-relaxed text-secondary sm:text-[15px]">
              Quality begins with the way we think,
              the decisions we consider and the
              attention we bring to each stage
              of an engagement.
            </p>
          </div>
        </div>

        {/* Quality ledger */}
        <div className="border-t border-primary/25">
          
          {/* Desktop ledger header */}
          <div className="hidden grid-cols-[0.35fr_1.1fr_1.4fr_0.65fr] gap-6 border-b border-primary/20 py-3 text-[10px] uppercase tracking-[0.2em] text-secondary lg:grid">
            <span>Reference</span>
            <span>Quality Principle</span>
            <span>Our Approach</span>
            <span className="text-right">Focus Area</span>
          </div>

          {/* Quality rows - ✅ Tightened padding and font sizes */}
          {qualityStandards.map((standard) => (
            <article
              key={standard.id}
              className="group grid min-w-0 gap-2 border-b border-primary/15 py-4 transition-colors duration-300 hover:bg-white/35 sm:gap-3 lg:grid-cols-[0.35fr_1.1fr_1.4fr_0.65fr] lg:items-center lg:gap-6"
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
              <h3 className="font-heading text-lg font-medium leading-tight tracking-tight text-primary transition-colors group-hover:text-accent-dark sm:text-xl lg:text-2xl">
                {standard.title}
              </h3>

              {/* Approach */}
              <p className="max-w-xl text-[13px] leading-relaxed text-secondary sm:text-sm">
                {standard.description}
              </p>

              {/* Focus area */}
              <div className="hidden items-center justify-end gap-3 lg:flex">
                <span className="text-xs text-secondary">
                  {standard.category}
                </span>
                
              </div>
            </article>
          ))}
        </div>

        {/* Closing editorial statement */}
        <div className="mt-6 flex flex-col justify-between gap-3 border border-primary/15 p-4 sm:mt-8 md:flex-row md:items-center md:p-5">
          <div className="flex items-center gap-3 sm:gap-4">
            <span className="size-2 shrink-0 bg-accent-dark" />
            <span className="text-[10px] uppercase tracking-[0.2em] text-accent-dark">
              A continuous consideration
            </span>
          </div>
          <p className="font-heading text-base font-medium tracking-tight text-primary sm:text-lg md:text-xl">
            Quality is a consideration at every stage.
          </p>
        </div>
      </Container>
    </Section>
  );
}