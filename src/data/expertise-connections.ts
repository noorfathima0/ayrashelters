
import type { ServiceSlug } from "@/data/services";

interface ExpertiseConnection {
  headline: string;
  description: string;
  related: ServiceSlug[];
}

export const expertiseConnections: Record<
  ServiceSlug,
  ExpertiseConnection
> = {
  construction: {
    headline:
      "Connecting vision with physical reality.",

    description:
      "Construction brings architectural ideas into the physical world. When combined with documentation, interior planning and boundary solutions, it supports a more coordinated approach to property development.",

    related: [
      "property-documentation",
      "interiors",
      "rcc-compound-walls",
    ],
  },

  "property-documentation": {
    headline:
      "Creating clarity before moving forward.",

    description:
      "Property documentation supports informed decisions across construction, land development and property transactions. It helps establish a clearer foundation for subsequent activities.",

    related: [
      "construction",
      "plotted-development",
      "property-investment-advisory",
    ],
  },

  "rcc-compound-walls": {
    headline:
      "Defining boundaries with purpose.",

    description:
      "Boundary infrastructure complements construction and land development by helping define property limits and supporting the planned use of available space.",

    related: [
      "construction",
      "plotted-development",
    ],
  },

  "plotted-development": {
    headline:
      "Transforming land into possibilities.",

    description:
      "Plotted development connects land planning, documentation, infrastructure and market opportunities, bringing together complementary expertise across the development lifecycle.",

    related: [
      "property-documentation",
      "rcc-compound-walls",
      "channel-partnerships",
      "property-investment-advisory",
    ],
  },

  interiors: {
    headline:
      "Bringing spaces closer to everyday life.",

    description:
      "Interior solutions complement construction and renovation by focusing on how spaces are experienced, organized and used after the structural work takes shape.",

    related: [
      "construction",
    ],
  },

  "channel-partnerships": {
    headline:
      "Connecting developments with opportunities.",

    description:
      "Channel partnerships bring property developments closer to potential buyers through sales and marketing support, complementing development and investment-related services.",

    related: [
      "plotted-development",
      "property-investment-advisory",
    ],
  },

  "property-investment-advisory": {
    headline:
      "Connecting opportunities with informed decisions.",

    description:
      "Property investment guidance brings together market opportunities, property requirements and relevant documentation considerations to support informed exploration of real estate options.",

    related: [
      "property-documentation",
      "plotted-development",
      "channel-partnerships",
    ],
  },
};
