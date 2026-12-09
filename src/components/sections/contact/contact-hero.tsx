import Link from "next/link";

import {
  ArrowDown,
  ArrowUpRight,
  MessageCircle,
  Phone,
  Mail,
} from "lucide-react";

import { Container } from "@/components/ui/container";

import {
  contactDetails,
  createWhatsAppLink,
} from "@/data/contact";

const contactChannels = [
  {
    id: "01",
    title: "WhatsApp",
    label: "Start a conversation",
    description:
      "Share your requirements and connect with our team.",
    detail: contactDetails.whatsapp.display,
    href: createWhatsAppLink(
      "Hello Ayra Shelters, I would like to discuss my requirements with your team."
    ),
    icon: MessageCircle,
    external: true,
  },
  {
    id: "02",
    title: "Give us a call",
    label: "Speak directly",
    description:
      "Let's talk about your ideas, questions and possibilities.",
    detail: contactDetails.phone.display,
    href: contactDetails.phone.href,
    icon: Phone,
    external: false,
  },
  {
    id: "03",
    title: "Write to us",
    label: "Share your vision",
    description:
      "Tell us more about what you have in mind.",
    detail: contactDetails.email.display,
    href: contactDetails.email.href,
    icon: Mail,
    external: false,
  },
];

export function ContactHero() {
  return (
    // ✅ Fixed top padding so the sticky navbar doesn't overlap the content
    <section className="relative isolate overflow-hidden bg-background pb-10 pt-15 md:pb-14 md:pt-24 lg:pt-20">
      <Container>

        {/* Section identification */}
        <div className="flex items-center justify-between gap-3 border-y border-border py-3 sm:gap-4 sm:py-4">
          <div className="flex items-center gap-3">
            <span className="size-2 shrink-0 bg-accent-dark" />
            <span className="text-eyebrow text-accent-dark">
              Start a Conversation
            </span>
          </div>
          <span className="shrink-0 text-[10px] tracking-widest text-secondary sm:text-xs">
            01 / CONNECT
          </span>
        </div>

        {/* Main editorial headline */}
        {/* ✅ Reduced padding from py-14 md:py-20 lg:py-24 to py-8 md:py-12 lg:py-16 */}
        <div className="relative flex flex-col items-center py-8 text-center md:py-12 lg:py-16">
          
          {/* Decorative side labels */}
          <span aria-hidden="true" className="absolute left-0 top-1/2 hidden -translate-y-1/2 font-mono text-[10px] tracking-widest text-secondary xl:block">
            AYRA / CONNECT
          </span>
          <span aria-hidden="true" className="absolute right-0 top-1/2 hidden -translate-y-1/2 font-mono text-[10px] tracking-widest text-secondary xl:block">
            OPEN / DIALOGUE
          </span>

          <div className="contact-eyebrow-enter mb-4 flex items-center gap-3 sm:mb-5 sm:gap-4">
            <span className="h-px w-6 bg-accent-dark/50 sm:w-8" />
            <span className="text-[10px] uppercase tracking-[0.25em] text-accent-dark">
              Every conversation matters
            </span>
            <span className="h-px w-6 bg-accent-dark/50 sm:w-8" />
          </div>

          {/* ✅ Massively reduced heading clamp max from 10rem to 6.5rem */}
          <h1 className="w-full font-heading font-semibold">
            <span className="block overflow-hidden pb-1 sm:pb-2">
              <span className="contact-title-enter block text-[clamp(2.5rem,8vw,6.5rem)] leading-[0.95] tracking-[-0.06em] text-primary">
                LET&apos;S TALK
              </span>
            </span>
            <span className="block overflow-hidden pb-1 sm:pb-2">
              <span className="contact-title-enter contact-title-delay contact-outline-text block text-[clamp(1.75rem,7.5vw,6rem)] leading-[1.05] tracking-[-0.06em]">
                POSSIBILITIES.
              </span>
            </span>
          </h1>

          <div className="contact-description-enter mt-5 max-w-xl sm:mt-6">
            <p className="font-heading text-lg font-medium tracking-tight text-primary sm:text-xl md:text-2xl">
              Whatever you have in mind,
              we&apos;re here to listen.
            </p>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-secondary sm:text-[15px]">
              From the first idea to the next
              milestone, meaningful possibilities
              begin with a conversation.
            </p>
          </div>
        </div>

        {/* Communication gateways */}
        <div className="contact-channels-enter grid border border-border md:grid-cols-3">
          {contactChannels.map((channel, index) => {
            const Icon = channel.icon;

            return (
              <a
                key={channel.id}
                href={channel.href}
                target={channel.external ? "_blank" : undefined}
                rel={channel.external ? "noopener noreferrer" : undefined}
                className={`
                  group relative isolate flex min-w-0 flex-col overflow-hidden p-5
                  transition-colors duration-500 hover:bg-primary hover:text-white
                  focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-accent-dark
                  md:p-6
                  ${index > 0 ? "border-t border-border md:border-l md:border-t-0" : ""}
                `}
              >
                {/* Top reference and arrow */}
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[10px] tracking-widest text-accent-dark transition-colors group-hover:text-brand-gold md:text-xs">
                    CHANNEL / {channel.id}
                  </span>
                  <ArrowUpRight
                    size={18}
                    strokeWidth={1.3}
                    aria-hidden="true"
                    className="text-accent-dark transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-brand-gold"
                  />
                </div>

                {/* Channel icon */}
                <div className="mt-4 flex size-10 items-center justify-center rounded-full border border-border text-accent-dark transition-colors duration-300 group-hover:border-brand-gold/30 group-hover:text-brand-gold sm:mt-5 sm:size-11">
                  <Icon size={18} strokeWidth={1.3} aria-hidden="true" />
                </div>

                {/* Channel information */}
                <div className="mt-3 flex-1 sm:mt-4">
                  <p className="text-[9px] uppercase tracking-[0.2em] text-accent-dark transition-colors group-hover:text-brand-gold md:text-[10px]">
                    {channel.label}
                  </p>
                  <h2 className="mt-1 font-heading text-xl font-medium leading-tight tracking-[-0.04em] text-primary transition-colors group-hover:text-white sm:mt-1.5 sm:text-2xl lg:text-3xl">
                    {channel.title}
                  </h2>
                  <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-secondary transition-colors group-hover:text-white/65 sm:mt-2 sm:text-[13px] md:text-sm">
                    {channel.description}
                  </p>
                </div>

                {/* Contact detail */}
                <div className="mt-5 border-t border-border pt-3 transition-colors group-hover:border-white/15 sm:mt-6 sm:pt-4">
                  <span className="break-all text-[13px] font-medium text-primary transition-colors group-hover:text-brand-gold sm:text-sm">
                    {channel.detail}
                  </span>
                </div>
              </a>
            );
          })}
        </div>

        {/* Guided conversation link */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-b border-border pb-5 text-center sm:mt-8 md:flex-row md:gap-6 md:pb-6 md:text-left">
          <div>
            <p className="font-heading text-lg font-medium tracking-tight text-primary sm:text-xl">
              Not sure where to begin?
            </p>
            <p className="mt-1 text-[13px] text-secondary sm:text-sm">
              Find the right starting point for your requirements.
            </p>
          </div>
          <a href="#choose-conversation" className="group inline-flex items-center gap-3 text-sm font-medium text-accent-dark sm:gap-4">
            Explore Your Options
            <span className="flex size-9 items-center justify-center rounded-full border border-border transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-white sm:size-10">
              <ArrowDown size={17} strokeWidth={1.5} aria-hidden="true" />
            </span>
          </a>
        </div>
      </Container>
    </section>
  );
}