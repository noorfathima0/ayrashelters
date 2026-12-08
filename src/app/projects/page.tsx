
import type { Metadata } from "next";

import { ProjectAtlasExperience } from "@/components/projects/project-atlas-experience";

export const metadata: Metadata = {
  title: "Project Atlas | Ayra Shelters",

  description:
    "Explore the Ayra Shelters project portfolio, featuring residential plotted developments, managed farmland and upcoming real estate opportunities.",

  openGraph: {
    title: "Project Atlas | Ayra Shelters",

    description:
      "A collection of places. A world of possibilities. Discover the Ayra Shelters project portfolio.",

    type: "website",
  },
};

export default function ProjectsPage() {
  return (
    <main className="bg-background projects-page">

      <ProjectAtlasExperience />

    </main>
  );
}
