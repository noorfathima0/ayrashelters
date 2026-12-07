
import type { ServiceSlug } from "@/data/services";

export interface ServiceDetail {
  hero: {
    headline: string;
    accent: string;
    introduction: string;
    imageStatement: string;
  };
}

export const serviceDetails: Record<
  ServiceSlug,
  ServiceDetail
> = {
  construction: {
    hero: {
      headline: "From foundations",
      accent: "to possibilities.",

      introduction:
        "Creating residential and commercial spaces through thoughtful planning, quality workmanship and systematic execution.",

      imageStatement: "Building the future.",
    },
  },

  "property-documentation": {
    hero: {
      headline: "Clarity today.",
      accent: "Confidence tomorrow.",

      introduction:
        "Helping you navigate property documentation, records and approval requirements with greater clarity and a structured approach.",

      imageStatement: "Clarity at every step.",
    },
  },

  "rcc-compound-walls": {
    hero: {
      headline: "Strong foundations.",
      accent: "Defined boundaries.",

      introduction:
        "Reinforced cement concrete compound wall solutions designed around property boundaries and development requirements.",

      imageStatement: "Strength with purpose.",
    },
  },

  "plotted-development": {
    hero: {
      headline: "Beyond land.",
      accent: "Towards opportunity.",

      introduction:
        "Exploring the potential of land through planned development, infrastructure considerations and collaborative development opportunities.",

      imageStatement: "Transforming potential.",
    },
  },

  interiors: {
    hero: {
      headline: "Beyond aesthetics.",
      accent: "Designed for living.",

      introduction:
        "Creating thoughtful interior environments that bring together functionality, individual preferences and everyday experiences.",

      imageStatement: "Spaces with character.",
    },
  },

  "channel-partnerships": {
    hero: {
      headline: "Connecting developments.",
      accent: "Creating opportunities.",

      introduction:
        "Supporting real estate developers through collaborative partnerships, property marketing and sales initiatives.",

      imageStatement: "Growing through collaboration.",
    },
  },

  "property-investment-advisory": {
    hero: {
      headline: "Beyond property.",
      accent: "Towards possibility.",

      introduction:
        "Helping you explore real estate investment opportunities across South India and Dubai, aligned with your individual property requirements.",

      imageStatement: "Explore beyond boundaries.",
    },
  },
};
