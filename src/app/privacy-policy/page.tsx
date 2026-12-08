
import type { Metadata } from "next";

import { LegalLayout } from "@/components/sections/legal/legal-layout";

import { privacyPolicy } from "@/data/legal";

export const metadata: Metadata = {
  title: "Privacy Policy | Ayra Shelters",

  description:
    "Learn how Ayra Shelters handles personal information, website enquiries and customer communications.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout
      document={privacyPolicy}
      relatedDocument={{
        title: "Terms & Conditions",
        href: "/terms-and-conditions",
      }}
    />
  );
}
