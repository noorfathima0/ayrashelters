
import type { ServiceSlug } from "@/data/services";

export interface Solution {
  id: string;
  title: string;
  subtitle: string;
  headline: string;
  description: string;
  serviceSlugs: ServiceSlug[];
}

export const solutions: Solution[] = [
  {
    id: "build",
    title: "Build a property",
    subtitle: "Homes, villas and commercial spaces",

    headline:
      "From an idea to a place you can call your own.",

    description:
      "Bring your construction vision forward with complementary expertise in planning, construction, documentation and interior solutions.",

    serviceSlugs: [
      "construction",
      "interiors",
      "property-documentation",
      "rcc-compound-walls",
    ],
  },

  {
    id: "renovate",
    title: "Renovate my property",
    subtitle: "Transform and upgrade existing spaces",

    headline:
      "Give your existing space a new perspective.",

    description:
      "Explore renovation and interior solutions that help transform your existing property around your evolving requirements.",

    serviceSlugs: [
      "construction",
      "interiors",
    ],
  },

  {
    id: "develop",
    title: "Develop my land",
    subtitle: "Layouts, infrastructure and development",

    headline:
      "Discover what your land could become.",

    description:
      "Explore land development possibilities with complementary expertise in documentation, boundary infrastructure and development planning.",

    serviceSlugs: [
      "plotted-development",
      "property-documentation",
      "rcc-compound-walls",
      "channel-partnerships",
    ],
  },

  {
    id: "interiors",
    title: "Design my interiors",
    subtitle: "Functional and thoughtfully designed spaces",

    headline:
      "Create spaces that feel distinctly yours.",

    description:
      "Explore interior solutions that bring together functionality, aesthetics and your individual lifestyle or business requirements.",

    serviceSlugs: [
      "interiors",
      "construction",
    ],
  },

  {
    id: "documentation",
    title: "Resolve property documentation",
    subtitle: "Property records and approvals",

    headline:
      "Move forward with greater clarity.",

    description:
      "Get assistance with property-related documentation requirements, including records, approvals and relevant property procedures.",

    serviceSlugs: [
      "property-documentation",
    ],
  },

  {
    id: "invest",
    title: "Invest in property",
    subtitle: "Explore real estate opportunities",

    headline:
      "Explore opportunities beyond the obvious.",

    description:
      "Discover property investment opportunities aligned with your requirements across South India and Dubai.",

    serviceSlugs: [
      "property-investment-advisory",
      "property-documentation",
      "plotted-development",
    ],
  },

  {
    id: "market",
    title: "Market my development",
    subtitle: "Developer partnerships and sales support",

    headline:
      "Connect your development with the right audience.",

    description:
      "Explore channel partnership opportunities and property marketing support designed around your development requirements.",

    serviceSlugs: [
      "channel-partnerships",
    ],
  },
];
