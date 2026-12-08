
import type { Metadata } from "next";

import { LegalLayout } from "@/components/sections/legal/legal-layout";

import { termsAndConditions } from "@/data/legal";

export const metadata: Metadata = {
  title: "Terms & Conditions | Ayra Shelters",

  description:
    "Read the terms governing the use of the Ayra Shelters website, property information and service enquiries.",
};

export default function TermsAndConditionsPage() {
  return (
    <LegalLayout
      document={termsAndConditions}
      relatedDocument={{
        title: "Privacy Policy",
        href: "/privacy-policy",
      }}
    />
  );
}
