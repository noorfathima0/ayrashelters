import {
  ArrowUpRight,
  MessageCircle,
  Phone,
} from "lucide-react";

import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";

import {
  ConversationWizard,
} from "@/components/forms/conversation-wizard";

import {
  contactDetails,
  createWhatsAppLink,
} from "@/data/contact";

export function ChooseConversation() {
  return (
    <Section
      id="choose-conversation"
      dark
      // ✅ Override default padding, fix scroll margin, and fix invalid background grid class
      className="relative isolate scroll-mt-20 overflow-hidden py-10 md:py-14"
    >

      {/* Background texture */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 -z-10
          opacity-[0.035]
          bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)]
          bg-[length:80px_80px]
        "
      />

      <Container>

        {/* Section identification */}
        <div className="flex items-center justify-between gap-3 border-y border-white/15 py-3 sm:gap-4 sm:py-4">
          <div className="flex min-w-0 items-center gap-3">
            <span className="size-2 shrink-0 bg-brand-gold" />
            <span className="text-eyebrow text-brand-gold">
              Choose Your Conversation
            </span>
          </div>
          <span className="shrink-0 text-[10px] tracking-widest text-white/50 sm:text-xs">
            02 / YOUR INTENTION
          </span>
        </div>

        {/* Editorial introduction */}
        {/* ✅ Reduced py from py-12 md:py-16 to py-6 md:py-10 */}
        <div className="grid items-end gap-4 py-6 md:gap-8 md:py-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-12">
          <div>
            <p className="mb-3 text-[10px] uppercase tracking-[0.25em] text-brand-gold sm:mb-4">
              A more meaningful starting point
            </p>
            {/* ✅ Reduced heading max clamp from 6rem to 4rem */}
            <h2 className="font-heading text-[clamp(2rem,4vw,4rem)] font-semibold leading-[1.05] tracking-[-0.045em] text-white text-balance">
              Different ambitions.
              <span className="block text-brand-gold">
                Different conversations.
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-white/65 sm:text-[15px] lg:justify-self-end">
            Tell us a little about what you have
            in mind. We&apos;ll help you begin the
            right conversation with our team.
          </p>
        </div>

        {/* Smart enquiry workspace */}
        <ConversationWizard />

        {/* Alternative communication options */}
        <div className="mt-6 flex flex-col justify-between gap-4 border-b border-white/15 pb-6 sm:mt-8 lg:flex-row lg:items-center">
          <div>
            <p className="font-heading text-lg font-medium text-white sm:text-xl">
              Prefer a direct conversation?
            </p>
            <p className="mt-1 text-[13px] text-white/50 sm:text-sm">
              You can always reach out to our team directly.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-4 sm:gap-x-8">
            <a
              href={contactDetails.phone.href}
              className="group inline-flex items-center gap-2 text-sm text-white/75 transition-colors hover:text-brand-gold sm:gap-3"
            >
              <Phone
                size={16}
                strokeWidth={1.4}
                className="text-brand-gold"
              />
              Give us a call
              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>

            <a
              href={createWhatsAppLink(
                "Hello Ayra Shelters, I would like to connect with your team."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-sm text-white/75 transition-colors hover:text-brand-gold sm:gap-3"
            >
              <MessageCircle
                size={17}
                strokeWidth={1.4}
                className="text-brand-gold"
              />
              Chat on WhatsApp
              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>

      </Container>

    </Section>
  );
}