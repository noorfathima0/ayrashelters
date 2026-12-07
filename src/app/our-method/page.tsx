
import type { Metadata } from "next";

import {
  MethodHero,
} from "@/components/sections/our-method/method-hero";

import {
  AyraFramework,
} from "@/components/sections/our-method/ayra-framework";

import {
  QualityStandard,
} from "@/components/sections/our-method/quality-standard";

import {
  MethodCTA,
} from "@/components/sections/our-method/method-cta";

export const metadata: Metadata = {
  title: "Our Method | Ayra Shelters",

  description:
    "Discover the Ayra Method, a quality-focused and system-driven approach to construction, property development and real estate services.",

  openGraph: {
    title: "Our Method | Ayra Shelters",

    description:
      "From idea to reality. Explore the principles, structured framework and quality-focused approach behind Ayra Shelters.",

    type: "website",
  },
};

export default function OurMethodPage() {
  return (
    <main className="bg-background our-method-page">

      <MethodHero />

      <AyraFramework />

      <QualityStandard />

      <MethodCTA />

    </main>
  );
}
