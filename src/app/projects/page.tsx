
import type { Metadata } from "next";

import {
  AtlasHero,
} from "@/components/sections/projects/atlas-hero";

export const metadata: Metadata = {
  title: "Project Atlas | Ayra Shelters",

  description:
    "Explore the Ayra Shelters project portfolio, featuring real estate developments, residential spaces and property opportunities.",

  openGraph: {
    title: "Project Atlas | Ayra Shelters",

    description:
      "Discover the developments, spaces and property opportunities that define the Ayra Shelters portfolio.",

    type: "website",
  },
};

export default function ProjectsPage() {
  return (
    <main className="bg-background">

      {/* 01 — Atlas Hero */}

      <AtlasHero />

      {/* 02 — Portfolio at a Glance */}

      {/* 03 — Featured Developments */}

      {/* 04 — Project Explorer */}

      {/* 05 — Geographical Atlas */}

      {/* 06 — Discover Your Opportunity */}

    </main>
  );
}
