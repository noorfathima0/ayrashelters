import Link from "next/link";

import {
  ArrowUpRight,
  Phone,
  Mail,
  MessageCircle,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const whatsappMessage = encodeURIComponent(
  "Hello Ayra Shelters, I would like to discuss my property requirements with your team."
);

const contactOptions = [
  {
    id: "01",
    label: "Call Us",
    value: "+91 78928 22219",
    description: "Speak directly with our team.",
    href: "tel:+917892822219",
    icon: Phone,
    external: false,
  },
  {
    id: "02",
    label: "Email Us",
    value: "info@ayrashelters.com",
    description: "Share your vision with us.",
    href: "mailto:info@ayrashelters.com",
    icon: Mail,
    external: false,
  },
  {
    id: "03",
    label: "WhatsApp Us",
    value: "Start a conversation",
    description: "Connect with us on WhatsApp.",
    href: `https://wa.me/918778785266?text=${whatsappMessage}`,
    icon: MessageCircle,
    external: true,
  },
];

export function ProjectLeadGeneration() {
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
          pointer-events-none absolute inset-0 -z-10 opacity-[0.025]
          bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)]
          bg-size-[100px_100px]
        "
      />

      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -right-40 top-0 -z-10
          size-150 rounded-full bg-brand-gold/5 blur-[150px]
        "
      />

      <Container>
        {/* Section label */}
        <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-4">
          <div className="flex items-center gap-3">
            <span className="size-2 bg-brand-gold" />
            <span className="text-eyebrow text-brand-gold">
              Let&apos;s Build Together
            </span>
          </div>
          <span className="text-[10px] tracking-widest text-white/60 sm:text-xs">
            04 / CONNECT
          </span>
        </div>

        {/* Main typography experience */}
        <div className="py-8 md:py-10 lg:py-12">
          
          {/* Introductory label */}
          <div className="mb-4 flex items-center gap-3 md:mb-6">
            <span className="h-px w-8 bg-brand-gold" />
            <p className="text-eyebrow text-brand-gold">
              Have something in mind?
            </p>
          </div>

          {/* Oversized clickable heading */}
          <h2>
            <Link
              href="/contact"
              aria-label="Let's build together. Contact Ayra Shelters."
              className="
                group grid items-end gap-4 rounded-sm sm:grid-cols-[1fr_auto]
                focus-visible:outline-2 focus-visible:outline-brand-gold focus-visible:outline-offset-4
              "
            >
              <span className="block font-heading text-[clamp(2.5rem,8vw,6rem)] font-semibold leading-[0.85] tracking-[-0.075em]">
                <span className="block text-white transition-colors duration-500 group-hover:text-brand-gold">
                  LET&apos;S
                </span>
                <span
                  className="mt-1 block text-transparent transition-colors duration-500 group-hover:text-brand-gold md:mt-2"
                  style={{ WebkitTextStroke: "1px var(--color-brand-gold, #C5A572)" }}
                >
                  BUILD.
                </span>
              </span>

              {/* Oversized interactive arrow */}
              <span
                className="
                  relative flex size-16 shrink-0 items-center justify-center self-end
                  overflow-hidden rounded-full border border-brand-gold/50 text-brand-gold
                  transition-all duration-500 group-hover:border-brand-gold
                  group-hover:bg-brand-gold group-hover:text-primary
                  sm:size-20 md:size-24 lg:mb-1 lg:size-28
                "
              >
                <ArrowUpRight
                  aria-hidden="true"
                  strokeWidth={1}
                  className="
                    size-8 transition-transform duration-500 ease-out
                    motion-safe:group-hover:rotate-12 motion-safe:group-hover:scale-110
                    sm:size-10 md:size-12 lg:size-14
                  "
                />
              </span>
            </Link>
          </h2>

          {/* Supporting statement */}
          <div className="mt-6 grid gap-4 md:mt-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="font-heading text-base font-medium tracking-tight text-white md:text-xl">
                Your ambition. Our expertise.
              </p>
              <p className="mt-1.5 max-w-lg text-xs leading-relaxed text-white/65 md:text-sm">
                Every meaningful project begins with a
                conversation. Let&apos;s create something
                meaningful together.
              </p>
            </div>
            <span className="hidden text-[10px] uppercase tracking-[0.25em] text-white/55 lg:block">
              The beginning of something greater.
            </span>
          </div>
        </div>

        {/* Direct contact options - heavily tightened padding */}
        <div className="grid border-y border-white/15 md:grid-cols-3">
          {contactOptions.map((option, index) => {
            const Icon = option.icon;
            return (
              <a
                key={option.id}
                href={option.href}
                target={option.external ? "_blank" : undefined}
                rel={option.external ? "noopener noreferrer" : undefined}
                className={`
                  group relative min-w-0 overflow-hidden border-white/15
                  py-4 transition-colors duration-300 hover:bg-white/[0.04]
                  focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-gold
                  md:px-4 md:py-5 lg:px-5
                  ${index !== contactOptions.length - 1 ? "border-b md:border-b-0 md:border-r" : ""}
                `}
              >
                {/* Animated gold accent */}
                <span
                  aria-hidden="true"
                  className="
                    absolute bottom-0 left-0 h-0.5 w-full origin-left
                    scale-x-0 bg-brand-gold transition-transform duration-500
                    group-hover:scale-x-100 group-focus-visible:scale-x-100
                  "
                />

                {/* Contact label */}
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-brand-gold">
                    {option.id} / {option.label}
                  </span>
                  <Icon size={16} strokeWidth={1.5} aria-hidden="true" className="text-brand-gold/70" />
                </div>

                {/* Contact information */}
                <div className="mt-2 flex items-center justify-between gap-3">
                  <span className="min-w-0 wrap-break-word font-heading text-sm font-medium tracking-tight text-white transition-colors duration-300 group-hover:text-brand-gold md:text-base">
                    {option.value}
                    {option.external && (
                      <span className="sr-only"> (opens in a new tab)</span>
                    )}
                  </span>
                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="shrink-0 text-brand-gold transition-transform duration-300 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
                  />
                </div>

                <p className="mt-1 text-xs leading-relaxed text-white/60">
                  {option.description}
                </p>
              </a>
            );
          })}
        </div>

        {/* Closing brand statement */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
          <div className="flex items-center gap-2">
            <span className="size-1 bg-brand-gold" />
            <span className="text-[10px] uppercase tracking-[0.25em] text-white/65">
              Ayra Shelters
            </span>
          </div>
          <p className="font-heading text-xs font-medium tracking-tight text-brand-gold md:text-sm">
            Building Beyond Boundaries.
          </p>
        </div>
      </Container>
    </Section>
  );
}