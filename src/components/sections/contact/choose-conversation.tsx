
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
      className="relative isolate scroll-mt-24 overflow-hidden"
    >

      {/* Background texture */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 -z-10
          opacity-[0.035]
          bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)]
          bg-size-[80px_80px]
        "
      />

      <Container>

        {/* Section identification */}

        <div className="flex items-center justify-between gap-4 border-y border-white/15 py-5">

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

        <div className="grid items-end gap-7 py-12 md:py-16 lg:grid-cols-[1.3fr_0.7fr]">

          <div>

            <p className="mb-5 text-[10px] uppercase tracking-[0.25em] text-brand-gold">
              A more meaningful starting point
            </p>

            <h2 className="font-heading text-[clamp(2.5rem,5.5vw,6rem)] font-semibold leading-[1.05] tracking-[-0.055em] text-white">

              Different ambitions.

              <span className="block text-brand-gold">
                Different conversations.
              </span>

            </h2>

          </div>

          <p className="max-w-sm text-sm leading-relaxed text-white/65 md:text-base lg:justify-self-end">

            Tell us a little about what you have
            in mind. We&apos;ll help you begin the
            right conversation with our team.

          </p>

        </div>

        {/* Smart enquiry workspace */}

        <ConversationWizard />

        {/* Alternative communication options */}

        <div className="mt-8 flex flex-col justify-between gap-6 border-b border-white/15 pb-7 lg:flex-row lg:items-center">

          <div>

            <p className="font-heading text-xl font-medium text-white">
              Prefer a direct conversation?
            </p>

            <p className="mt-2 text-sm text-white/50">
              You can always reach out to our team directly.
            </p>

          </div>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">

            <a
              href={contactDetails.phone.href}
              className="group inline-flex items-center gap-3 text-sm text-white/75 transition-colors hover:text-brand-gold"
            >

              <Phone
                size={17}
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
              className="group inline-flex items-center gap-3 text-sm text-white/75 transition-colors hover:text-brand-gold"
            >

              <MessageCircle
                size={18}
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
