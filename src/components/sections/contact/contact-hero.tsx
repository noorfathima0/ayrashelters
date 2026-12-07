import Link from "next/link";

import {
  ArrowDown,
  ArrowUpRight,
  ChevronRight,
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
    <section className="relative isolate overflow-hidden bg-background pb-12 pt-8 md:pb-20 md:pt-12">
      <Container>
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex items-center gap-2 text-xs text-secondary">
            <li>
              <Link href="/" className="transition-colors hover:text-accent-dark">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight size={13} />
            </li>
            <li aria-current="page" className="font-medium text-primary">
              Contact
            </li>
          </ol>
        </nav>

        {/* Section identification */}
        <div className="flex items-center justify-between gap-4 border-y border-border py-5">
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
        <div className="relative flex flex-col items-center py-14 text-center md:py-20 lg:py-24">
          {/* Decorative side labels */}
          <span aria-hidden="true" className="absolute left-0 top-1/2 hidden -translate-y-1/2 font-mono text-[10px] tracking-widest text-secondary xl:block">
            AYRA / CONNECT
          </span>
          <span aria-hidden="true" className="absolute right-0 top-1/2 hidden -translate-y-1/2 font-mono text-[10px] tracking-widest text-secondary xl:block">
            OPEN / DIALOGUE
          </span>

          <div className="contact-eyebrow-enter mb-7 flex items-center gap-4">
            <span className="h-px w-8 bg-accent-dark/50" />
            <span className="text-[10px] uppercase tracking-[0.25em] text-accent-dark">
              Every conversation matters
            </span>
            <span className="h-px w-8 bg-accent-dark/50" />
          </div>

          <h1 className="w-full font-heading font-semibold">
            <span className="block overflow-hidden pb-2">
              <span className="contact-title-enter block text-[clamp(3rem,10vw,10rem)] leading-[0.95] tracking-[-0.075em] text-primary">
                LET&apos;S TALK
              </span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span className="contact-title-enter contact-title-delay contact-outline-text block text-[clamp(2.2rem,9.5vw,9.5rem)] leading-[1.05] tracking-[-0.075em]">
                POSSIBILITIES.
              </span>
            </span>
          </h1>

          <div className="contact-description-enter mt-7 max-w-xl">
            <p className="font-heading text-xl font-medium tracking-tight text-primary md:text-2xl">
              Whatever you have in mind,
              we&apos;re here to listen.
            </p>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-secondary md:text-base">
              From the first idea to the next
              milestone, meaningful possibilities
              begin with a conversation.
            </p>
          </div>
        </div>

        {/* Communication gateways - height reduced */}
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
                    size={20}
                    strokeWidth={1.3}
                    aria-hidden="true"
                    className="text-accent-dark transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-brand-gold"
                  />
                </div>

                {/* Channel icon */}
                <div className="mt-5 flex size-11 items-center justify-center rounded-full border border-border text-accent-dark transition-colors duration-300 group-hover:border-brand-gold/30 group-hover:text-brand-gold">
                  <Icon size={20} strokeWidth={1.3} aria-hidden="true" />
                </div>

                {/* Channel information */}
                <div className="mt-4 flex-1">
                  <p className="text-[9px] uppercase tracking-[0.2em] text-accent-dark transition-colors group-hover:text-brand-gold md:text-[10px]">
                    {channel.label}
                  </p>
                  <h2 className="mt-1.5 font-heading text-2xl font-medium leading-tight tracking-[-0.04em] text-primary transition-colors group-hover:text-white lg:text-3xl">
                    {channel.title}
                  </h2>
                  <p className="mt-2 max-w-xs text-xs leading-relaxed text-secondary transition-colors group-hover:text-white/65 md:text-sm">
                    {channel.description}
                  </p>
                </div>

                {/* Contact detail */}
                <div className="mt-6 border-t border-border pt-4 transition-colors group-hover:border-white/15">
                  <span className="break-all text-xs font-medium text-primary transition-colors group-hover:text-brand-gold md:text-sm">
                    {channel.detail}
                  </span>
                </div>
              </a>
            );
          })}
        </div>

        {/* Guided conversation link */}
        <div className="mt-10 flex flex-col items-center justify-between gap-5 border-b border-border pb-7 text-center md:flex-row md:text-left">
          <div>
            <p className="font-heading text-xl font-medium tracking-tight text-primary">
              Not sure where to begin?
            </p>
            <p className="mt-1 text-sm text-secondary">
              Find the right starting point for your requirements.
            </p>
          </div>
          <a href="#choose-conversation" className="group inline-flex items-center gap-4 text-sm font-medium text-accent-dark">
            Explore Your Options
            <span className="flex size-11 items-center justify-center rounded-full border border-border transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-white">
              <ArrowDown size={19} strokeWidth={1.5} aria-hidden="true" />
            </span>
          </a>
        </div>
      </Container>
    </section>
  );
}