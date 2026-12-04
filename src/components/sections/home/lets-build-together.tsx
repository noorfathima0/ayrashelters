
import {
  ArrowUpRight,
  Phone,
  Mail,
  MessageCircle,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { EnquiryForm } from "@/components/forms/enquiry-form";

export function LetsBuildTogether() {
  return (
    <Section
      id="lets-build-together"
      dark
      className="relative isolate overflow-hidden"
    >
      {/* Architectural background grid */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          -z-10 opacity-[0.035]
          bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)]
          bg-size-[80px_80px]
        "
      />

      <Container>
        {/* Section label */}

        <div className="mb-12 flex items-center justify-between gap-3 border-b border-white/15 pb-5">
          <div className="flex items-center gap-3">
            <span className="size-2 bg-brand-gold" />

            <span className="text-eyebrow text-brand-gold">
              Let&apos;s Build Together
            </span>
          </div>

          <span className="text-[10px] tracking-widest text-white/50 sm:text-xs">
            07 / CONNECT
          </span>
        </div>

        {/* Main layout */}

        <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-20">

          {/* Left editorial content */}

          <div>
            <p className="text-eyebrow text-brand-gold">
              Your vision. Our expertise.
            </p>

            <h2
              className="
                mt-6 font-heading
                text-[clamp(2.75rem,5vw,5.5rem)]
                font-semibold leading-[1.05]
                tracking-[-0.055em]
              "
            >
              Great things
              <span className="block">
                begin with a
              </span>

              <span className="block text-brand-gold">
                conversation.
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-body leading-relaxed text-white/65">
              Whether you&apos;re planning a new development,
              transforming an existing space or exploring
              property opportunities, we&apos;re ready to
              understand your vision.
            </p>

            {/* Direct contact options */}

            <div className="mt-10 max-w-lg border-t border-white/15">
              <a
                href="tel:+917892822219"
                className="
                  group flex items-center gap-4
                  border-b border-white/15 py-5
                  transition-colors hover:text-brand-gold
                "
              >
                <Phone
                  size={19}
                  className="text-brand-gold"
                  aria-hidden="true"
                />

                <div className="flex-1">
                  <p className="text-xs text-white/50">
                    Give us a call
                  </p>

                  <p className="mt-1 text-sm font-medium">
                    +91 78928 22219
                  </p>
                </div>

                <ArrowUpRight size={17} />
              </a>

              <a
                href="mailto:info@ayrashelters.com"
                className="
                  group flex items-center gap-4
                  border-b border-white/15 py-5
                  transition-colors hover:text-brand-gold
                "
              >
                <Mail
                  size={19}
                  className="text-brand-gold"
                  aria-hidden="true"
                />

                <div className="min-w-0 flex-1">
                  <p className="text-xs text-white/50">
                    Write to us
                  </p>

                  <p className="mt-1 break-all text-sm font-medium">
                    info@ayrashelters.com
                  </p>
                </div>

                <ArrowUpRight size={17} />
              </a>

              <a
                href="https://wa.me/918778785266"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  group flex items-center gap-4
                  border-b border-white/15 py-5
                  transition-colors hover:text-brand-gold
                "
              >
                <MessageCircle
                  size={19}
                  className="text-brand-gold"
                  aria-hidden="true"
                />

                <div className="flex-1">
                  <p className="text-xs text-white/50">
                    Chat with us
                  </p>

                  <p className="mt-1 text-sm font-medium">
                    +91 87787 85266
                  </p>
                </div>

                <ArrowUpRight size={17} />
              </a>
            </div>
          </div>

          {/* Right enquiry panel */}

          <div
            className="
              relative rounded-card
              border border-white/15
              bg-white/4 p-6
              backdrop-blur-sm
              sm:p-8 xl:p-10
            "
          >
            {/* Decorative architectural corners */}

            <span
              aria-hidden="true"
              className="
                absolute -left-px -top-px
                size-5 border-l border-t
                border-brand-gold
              "
            />

            <span
              aria-hidden="true"
              className="
                absolute -bottom-px -right-px
                size-5 border-b border-r
                border-brand-gold
              "
            />

            <p className="text-eyebrow text-brand-gold">
              Start here
            </p>

            <h3 className="mt-3 font-heading text-3xl font-semibold tracking-tight">
              Tell us your vision.
            </h3>

            <p className="mb-8 mt-3 text-sm leading-relaxed text-white/60">
              Share a few details about what you have
              in mind, and let&apos;s explore the possibilities.
            </p>

            <EnquiryForm />
          </div>
        </div>

        {/* Closing statement */}

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-7 lg:mt-20">
          <p className="text-xs uppercase tracking-[0.2em] text-white/50">
            Ayra Shelters
          </p>

          <p className="font-heading text-sm font-medium text-brand-gold">
            Building Beyond Boundaries.
          </p>
        </div>
      </Container>
    </Section>
  );
}
