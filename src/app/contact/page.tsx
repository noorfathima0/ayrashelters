
import type { Metadata } from "next";

import {
  ContactHero,
} from "@/components/sections/contact/contact-hero";

import {
  ChooseConversation,
} from "@/components/sections/contact/choose-conversation";

import {
  FindUs,
} from "@/components/sections/contact/find-us";

export const metadata: Metadata = {
  title: "Contact Us | Ayra Shelters",

  description:
    "Connect with Ayra Shelters in Mysore to discuss construction, property development, interior solutions, property documentation and real estate investment requirements.",

  openGraph: {
    title: "Let's Talk Possibilities | Ayra Shelters",

    description:
      "Every meaningful possibility begins with a conversation. Connect with the Ayra Shelters team.",

    type: "website",
  },
};

export default function ContactPage() {
  return (
    <main className="bg-background contact-page">

      {/* 01 — Contact Hero */}

      <ContactHero />

      {/* 02 — Choose Your Conversation */}

      <ChooseConversation />

      {/* 03 — Find Us */}

      <FindUs />

    </main>
  );
}
