
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { company } from "@/data/company";

export function OurPhilosophy() {
  return (
    <Section
      id="our-philosophy"
      dark
      // ✅ Override default padding to make the section more compact
      className="relative isolate overflow-hidden py-10 md:py-14"
    >
      <style>{`
        @keyframes philosophy-enter {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .philosophy-enter {
          animation: philosophy-enter 700ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .philosophy-enter-delay {
          animation-delay: 140ms;
        }

        @media (prefers-reduced-motion: reduce) {
          .philosophy-enter {
            animation: none;
          }
        }
      `}</style>

      {/* Architectural background grid */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 -z-10 opacity-[0.035]
          bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)]
          bg-[length:100px_100px]
        "
      />

      <Container>
        {/* Section label */}
        <div className="mb-4 flex items-center justify-between gap-3 border-b border-white/15 pb-2.5 sm:mb-5 sm:pb-3">
          <div className="flex items-center gap-3">
            <span className="size-2 shrink-0 bg-brand-gold" />
            <span className="text-eyebrow text-brand-gold">
              Our Philosophy
            </span>
          </div>

          <span className="shrink-0 text-[10px] tracking-widest text-white/50 sm:text-xs">
            03 / WHAT DRIVES US
          </span>
        </div>

        {/* Editorial introduction */}
        <div className="grid gap-4 md:grid-cols-2 md:items-end md:gap-8 lg:grid-cols-[1.5fr_1fr]">
          {/* ✅ Reduced max size from 4rem to 3.25rem */}
          <h2 className="font-heading text-[clamp(1.875rem,3.5vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-balance">
            Purpose beyond
            <span className="block text-brand-gold">
              every project.
            </span>
          </h2>

          <p className="max-w-md text-sm leading-relaxed text-white/65 md:text-base md:justify-self-end">
            What we build is shaped by what we believe. Our philosophy guides
            the decisions we make, the relationships we build and the outcomes
            we work towards.
          </p>
        </div>

        {/* Vision and Mission */}
        <div className="mt-6 grid border-y border-white/20 md:grid-cols-2 lg:mt-8">
          
          {/* Vision */}
          <article className="philosophy-enter group relative overflow-hidden border-b border-white/20 py-6 md:border-b-0 md:border-r md:py-8 md:pr-8 lg:pr-12">
            
            {/* Decorative number - made smaller */}
            <span
              aria-hidden="true"
              className="
                pointer-events-none absolute
                -right-2 top-4 font-heading
                text-[5rem] font-semibold
                leading-none text-transparent
                transition-all duration-500 ease-out
                group-hover:-translate-y-1 group-hover:scale-105
                group-hover:[-webkit-text-stroke:1px_rgba(212,175,55,0.55)]
                md:right-4 lg:text-[7rem]
              "
              style={{ WebkitTextStroke: "1px rgba(255,255,255,0.08)" }}
            >
              01
            </span>

            <div className="relative">
              <div className="flex items-center justify-between">
                <span className="text-eyebrow text-brand-gold">
                  Looking ahead
                </span>
                
              </div>

              {/* ✅ Tightened margins and sizes */}
              <h3 className="mt-4 font-heading text-2xl font-semibold tracking-[-0.04em] md:text-3xl">
                Our Vision<span className="text-brand-gold">.</span>
              </h3>

              <span className="mt-3 block h-px w-8 bg-brand-gold" />

              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75 md:text-base">
                {company.vision}
              </p>
            </div>
          </article>

          {/* Mission */}
          <article className="philosophy-enter philosophy-enter-delay group relative overflow-hidden py-6 md:py-8 md:pl-8 lg:pl-12">
            
            {/* Decorative number - made smaller */}
            <span
              aria-hidden="true"
              className="
                pointer-events-none absolute
                transition-all duration-500 ease-out
                group-hover:-translate-y-1 group-hover:scale-105
                group-hover:[-webkit-text-stroke:1px_rgba(212,175,55,0.55)]
                -right-2 top-4 font-heading
                text-[5rem] font-semibold
                leading-none text-transparent
                lg:text-[7rem]
              "
              style={{ WebkitTextStroke: "1px rgba(255,255,255,0.08)" }}
            >
              02
            </span>

            <div className="relative">
              <div className="flex items-center justify-between">
                <span className="text-eyebrow text-brand-gold">
                  Moving forward
                </span>
              
              </div>

              {/* ✅ Tightened margins and sizes */}
              <h3 className="mt-4 font-heading text-2xl font-semibold tracking-[-0.04em] md:text-3xl">
                Our Mission<span className="text-brand-gold">.</span>
              </h3>

              <span className="mt-3 block h-px w-8 bg-brand-gold" />

              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75 md:text-base">
                {company.mission}
              </p>
            </div>
          </article>

        </div>

        {/* Closing brand statement */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 sm:mt-6 sm:gap-4">
          <p className="font-heading text-base font-medium tracking-tight md:text-lg">
            Clear in purpose.
            <span className="text-brand-gold">
              {" "}Consistent in action.
            </span>
          </p>

          <span className="text-[10px] uppercase tracking-[0.2em] text-white/40">
            The Ayra Philosophy
          </span>
        </div>
      </Container>
    </Section>
  );
}