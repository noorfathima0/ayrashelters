
import type { Metadata } from "next";

import { ExpertiseHero } from "@/components/sections/expertise/expertise-hero";
import { ExpertiseDirectory } from "@/components/sections/expertise/expertise-directory";
import { ConnectedExpertise } from "@/components/sections/expertise/connected-expertise";
import { FindYourSolution } from "@/components/sections/expertise/find-your-solution";
import { ExpertiseCTA } from "@/components/sections/expertise/expertise-cta";

export const metadata: Metadata = {
  title: "Our Expertise | Ayra Shelters",

  description:
    "Explore Ayra Shelters' expertise in construction, interiors, legal documentation, RCC compound walls, plotted developments, channel partnerships and property investment advisory.",

  openGraph: {
    title: "Our Expertise | Ayra Shelters",

    description:
      "Diverse capabilities and a system-driven approach to construction, property development and real estate services.",

    type: "website",

    images: [
      {
        url: "/images/expertise/hero-main.png",
        alt: "Ayra Shelters Expertise",
      },
    ],
  },
};

export default function ExpertisePage() {
  return (
    <main className= "expertise-page">

      <ExpertiseHero />

      <ExpertiseDirectory />

      <ConnectedExpertise />

      <FindYourSolution />

      <ExpertiseCTA />

    </main>
  );
}
