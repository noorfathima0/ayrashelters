
import Link from "next/link";

import {
  ArrowUpRight,
  ArrowDown,
  MessageCircle,
  Compass,
} from "lucide-react";

import { Container } from "@/components/ui/container";

import {
  createWhatsAppLink,
} from "@/data/contact";

export function ProjectLeadGeneration() {
  const whatsappUrl = createWhatsAppLink(
    "Hello Ayra Shelters,\n\n" +
      "I have explored your Project Atlas and would like to know more about the available property opportunities.\n\n" +
      "Please guide me through the next steps."
  );

  return (
    <section
      id="project-enquiry"
      className="relative isolate overflow-hidden bg-[#E7E3DC] py-16 md:py-24"
    >

      {/* ==================================
          ARCHITECTURAL BACKGROUND
      ================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >

        <svg
          viewBox="0 0 1440 800"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full"
        >

          {Array.from(
            { length: 12 },
            (_, index) => {
              const inset = index * 38;

              return (
                <path
                  key={index}
                  d={`
                    M ${180 + inset} 850
                    V 380
                    A ${540 - inset} ${540 - inset}
                    0 0 1 ${1260 - inset} 380
                    V 850
                  `}
                  stroke="#A1845C"
                  strokeWidth="0.8"
                  opacity="0.14"
                />
              );
            }
          )}

          <path
            d="M720 0 V800"
            stroke="#A1845C"
            strokeWidth="0.7"
            strokeDasharray="5 10"
            opacity="0.15"
          />

        </svg>

        {/* Soft central background */}

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#E7E3DC_10%,transparent_75%)]" />

      </div>

      <Container>

        {/* ==================================
            SECTION IDENTIFICATION
        ================================== */}

        <div className="flex items-center justify-between gap-4 border-t border-primary/15 pt-5">

          <div className="flex items-center gap-3">

            <span className="size-2 bg-accent-dark" />

            <span className="text-eyebrow text-accent-dark">

              Your Next Possibility

            </span>

          </div>

          <span className="text-right font-mono text-[10px] tracking-widest text-secondary md:text-xs">

            04 / WHAT&apos;S NEXT

          </span>

        </div>

        {/* ==================================
            CENTRAL EDITORIAL COMPOSITION
        ================================== */}

        <div className="mx-auto max-w-6xl px-2 py-16 text-center md:py-24">

          {/* Architectural symbol */}

          <div className="mb-8 flex justify-center">

            <div className="relative flex size-16 items-center justify-center rounded-full border border-accent-dark/30">

              <div className="absolute inset-2 rounded-full border border-accent-dark/20" />

              <Compass
                size={27}
                strokeWidth={1}
                className="text-accent-dark"
              />

            </div>

          </div>

          {/* Eyebrow */}

          <div className="mb-7 flex items-center justify-center gap-4">

            <span className="h-px w-8 bg-accent-dark/50 md:w-12" />

            <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-accent-dark md:text-xs">

              The Next Chapter

            </span>

            <span className="h-px w-8 bg-accent-dark/50 md:w-12" />

          </div>

          {/* Main heading */}

          <h2 className="font-heading text-[clamp(2.8rem,6.5vw,7rem)] font-medium leading-[1.02] tracking-[-0.055em] text-primary">

            Your future deserves

            <span className="block text-accent-dark">

              a place to begin.

            </span>

          </h2>

          {/* Supporting content */}

          <p className="mx-auto mt-7 max-w-xl text-sm leading-relaxed text-secondary md:mt-9 md:text-base">

            Whether you are exploring a new
            investment, envisioning your future
            home or simply discovering what is
            possible, the right opportunity
            starts with a conversation.

          </p>

          {/* Primary action */}

          <div className="mt-10 flex justify-center">

            <Link
              href="/contact"
              className="group inline-flex items-center gap-8 rounded-button bg-primary px-7 py-4 text-sm font-medium text-white transition-colors duration-300 hover:bg-accent-dark md:px-9"
            >

              Let&apos;s Connect

              <ArrowUpRight
                size={19}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />

            </Link>

          </div>

          <p className="mt-5 text-[11px] tracking-wide text-secondary">

            No obligation. Just a conversation.

          </p>

        </div>

        {/* ==================================
            CONVERSION PATHWAYS
        ================================== */}

        <div className="grid border-y border-primary/15 md:grid-cols-2 md:divide-x md:divide-primary/15">

          {/* Explore projects */}

          <a
            href="#project-explorer"
            className="group flex items-center justify-between gap-5 border-b border-primary/15 px-2 py-7 transition-colors duration-300 hover:bg-white/30 md:border-b-0 md:px-8 md:py-9"
          >

            <div className="flex items-start gap-5">

              <span className="mt-1 font-mono text-xs text-accent-dark">

                01

              </span>

              <div>

                <h3 className="font-heading text-xl font-medium text-primary md:text-2xl">

                  Explore Opportunities

                </h3>

                <p className="mt-2 text-xs leading-relaxed text-secondary md:text-sm">

                  Discover a place that aligns
                  with your vision.

                </p>

              </div>

            </div>

            <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-primary/20 text-primary transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white">

              <ArrowDown
                size={19}
                className="rotate-180"
              />

            </span>

          </a>

          {/* WhatsApp enquiry */}

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-5 px-2 py-7 transition-colors duration-300 hover:bg-white/30 md:px-8 md:py-9"
          >

            <div className="flex items-start gap-5">

              <span className="mt-1 font-mono text-xs text-accent-dark">

                02

              </span>

              <div>

                <h3 className="font-heading text-xl font-medium text-primary md:text-2xl">

                  Speak to Our Team

                </h3>

                <p className="mt-2 text-xs leading-relaxed text-secondary md:text-sm">

                  Start a direct conversation
                  on WhatsApp.

                </p>

              </div>

            </div>

            <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-primary/20 text-primary transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white">

              <MessageCircle size={19} />

            </span>

          </a>

        </div>

        {/* ==================================
            CLOSING SIGNATURE
        ================================== */}

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">

          <p className="text-xs text-secondary">

            Possibilities begin somewhere.

          </p>

          <span className="font-mono text-[10px] tracking-[0.2em] text-accent-dark">

            AYRA / BEYOND BOUNDARIES

          </span>

        </div>

      </Container>

    </section>
  );
}
