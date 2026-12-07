
import type { ServiceSlug } from "@/data/services";

interface ServiceCTAData {
  headline: string;
  accent: string;
  description: string;
  placeholder: string;
}

export const serviceCTAContent: Record<
  ServiceSlug,
  ServiceCTAData
> = {
  construction: {
    headline: "Every great space",
    accent: "begins with a conversation.",

    description:
      "Whether you're planning a new construction or transforming an existing property, let's discuss your requirements.",

    placeholder:
      "Tell us about your property, construction plans or renovation requirements...",
  },

  "property-documentation": {
    headline: "Your next step",
    accent: "begins with clarity.",

    description:
      "Let's understand your property documentation requirements and explore the applicable next steps.",

    placeholder:
      "Tell us which property documents or procedures you need assistance with. Please do not include sensitive document numbers...",
  },

  "rcc-compound-walls": {
    headline: "Define your boundaries.",
    accent: "Begin with a conversation.",

    description:
      "Discuss your property boundary requirements and explore suitable compound wall construction solutions.",

    placeholder:
      "Tell us about your site, location and approximate boundary requirements...",
  },

  "plotted-development": {
    headline: "Your land.",
    accent: "New possibilities.",

    description:
      "Let's discuss your land, development objectives and potential collaboration opportunities.",

    placeholder:
      "Tell us about your land, location and intended development objectives...",
  },

  interiors: {
    headline: "Imagine your space.",
    accent: "Let's explore it together.",

    description:
      "Share your ideas, preferences and interior requirements. Every meaningful space begins with understanding.",

    placeholder:
      "Tell us about your space, preferred interior style and requirements...",
  },

  "channel-partnerships": {
    headline: "Better opportunities.",
    accent: "Built together.",

    description:
      "Let's explore how we can collaborate around your property development, sales and marketing objectives.",

    placeholder:
      "Tell us about your development and the partnership opportunities you are exploring...",
  },

  "property-investment-advisory": {
    headline: "Explore beyond",
    accent: "the familiar.",

    description:
      "Let's discuss your property preferences, objectives and the opportunities you would like to explore.",

    placeholder:
      "Tell us about your preferred locations, property type and investment objectives...",
  },
};
