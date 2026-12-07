
import type { Metadata } from "next";

import { DiscoverHero } from "@/components/sections/discover/discover-hero";
import { OurStory } from "@/components/sections/discover/our-story";
import { OurPhilosophy } from "@/components/sections/discover/our-philosophy";
import { CoreValues } from "@/components/sections/discover/core-values";
import { BehindTheBlueprint } from "@/components/sections/discover/behind-the-blueprint";
import { DiscoverCTA } from "@/components/sections/discover/discover-cta";

export const metadata: Metadata = {
  title: "Discover Ayra | Ayra Shelters",

  description:
    "Discover Ayra Shelters, a quality-focused real estate and construction company offering construction, property development and real estate services.",

  openGraph: {
    title: "Discover Ayra Shelters",
    description:
      "More than buildings. We build possibilities. Discover our approach to construction and real estate.",
    type: "website",
    images: [
      {
        url: "/images/discover/hero.png",
        alt: "Discover Ayra Shelters",
      },
    ],
  },
};

export default function DiscoverPage() {
  return (
    <main className="discover-page">

      <DiscoverHero />

      <OurStory/>

      <OurPhilosophy />

      <CoreValues />

      <BehindTheBlueprint />

      <DiscoverCTA />

    </main>
  );
}
