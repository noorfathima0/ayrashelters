import { Hero } from "@/components/sections/home/hero";
import { AyraInNumbers } from "@/components/sections/home/ayra-in-numbers";
import { WhatWeCreate } from "@/components/sections/home/what-we-create";
import { ProjectAtlas } from "@/components/sections/home/project-atlas";
import { VisionToReality } from "@/components/sections/home/vision-to-reality";
import { AyraMethod } from "@/components/sections/home/ayra-method";
import { OurFootprint } from "@/components/sections/home/our-footprint";
import { LetsBuildTogether } from "@/components/sections/home/lets-build-together";

export default function Home() {
  return (
    <main className="homepage">
      {/* 01 — Hero */}
      <Hero />

      {/* 02 — Ayra in Numbers */}
      <AyraInNumbers />

      {/* 03 — What We Create */}
      <WhatWeCreate />

      {/* 04 — Project Atlas */}
      <ProjectAtlas />

      {/* 05 — Vision to Reality */}
      <VisionToReality />

      {/* 06 — The Ayra Method */}
      <AyraMethod />

      {/* 07 — Our Footprint */}
      <OurFootprint />

      {/* 08 — Let's Build Together */}
      <LetsBuildTogether />
    </main>
  );
}