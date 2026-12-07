
import type { ServiceSlug } from "@/data/services";

export interface ServiceBenefit {
  title: string;
  description: string;
}

export interface ServiceBenefitsData {
  headline: string;
  accent: string;
  introduction: string;
  benefits: ServiceBenefit[];
  closingStatement: string;
}

export const serviceBenefits: Record<
  ServiceSlug,
  ServiceBenefitsData
> = {
  construction: {
    headline: "Built on principles.",
    accent: "Driven by purpose.",

    introduction:
      "Our approach brings together the principles that matter throughout the construction journey.",

    benefits: [
      {
        title: "Quality-focused Approach",
        description:
          "An emphasis on workmanship, materials and construction details throughout the project.",
      },
      {
        title: "Systematic Execution",
        description:
          "A structured approach to planning and coordinating construction activities.",
      },
      {
        title: "Requirement-led Planning",
        description:
          "Construction solutions shaped around the intended use, preferences and requirements of each client.",
      },
      {
        title: "Attention to Detail",
        description:
          "Consideration of the individual elements that contribute to the functionality and character of a space.",
      },
    ],

    closingStatement: "Quality. Clarity. Purpose.",
  },

  "property-documentation": {
    headline: "Clarity matters.",
    accent: "Every detail counts.",

    introduction:
      "Property documentation deserves a considered approach that helps clients understand requirements and applicable procedures.",

    benefits: [
      {
        title: "Structured Documentation",
        description:
          "An organized approach to understanding relevant property records and documentation requirements.",
      },
      {
        title: "Process Clarity",
        description:
          "Helping clients understand applicable procedures and the steps involved.",
      },
      {
        title: "Requirement-specific Assistance",
        description:
          "Support aligned with the individual property concern and documentation requirements.",
      },
      {
        title: "Professional Coordination",
        description:
          "Coordination with relevant qualified professionals where additional expertise is required.",
      },
    ],

    closingStatement: "Clarity in every detail.",
  },

  "rcc-compound-walls": {
    headline: "Strength begins",
    accent: "with consideration.",

    introduction:
      "Effective boundary solutions begin with understanding the property, its conditions and its intended requirements.",

    benefits: [
      {
        title: "Site-focused Planning",
        description:
          "Consideration of property boundaries, ground conditions and relevant site requirements.",
      },
      {
        title: "Structural Considerations",
        description:
          "An approach informed by applicable design requirements and qualified technical input where necessary.",
      },
      {
        title: "Material Awareness",
        description:
          "Attention to material requirements and their suitability for the agreed construction scope.",
      },
      {
        title: "Coordinated Construction",
        description:
          "A structured approach to organizing and executing agreed compound wall construction activities.",
      },
    ],

    closingStatement: "Strength with purpose.",
  },

  "plotted-development": {
    headline: "See the potential.",
    accent: "Plan the possibilities.",

    introduction:
      "Land development requires a broader perspective that considers the property, its stakeholders and its intended future.",

    benefits: [
      {
        title: "Development Perspective",
        description:
          "Exploring land potential through location, intended use and relevant development considerations.",
      },
      {
        title: "Structured Planning",
        description:
          "Considering layout, infrastructure and applicable development requirements.",
      },
      {
        title: "Collaborative Approach",
        description:
          "Exploring development arrangements around mutually understood stakeholder objectives.",
      },
      {
        title: "Long-term Perspective",
        description:
          "Considering how development decisions relate to the intended future use of the property.",
      },
    ],

    closingStatement: "Potential shaped by purpose.",
  },

  interiors: {
    headline: "Thoughtfully designed.",
    accent: "Personally considered.",

    introduction:
      "Interior solutions should reflect the people who experience them and the purpose each space serves.",

    benefits: [
      {
        title: "Individual Preferences",
        description:
          "Interior concepts developed around the client's lifestyle, tastes and functional requirements.",
      },
      {
        title: "Functional Thinking",
        description:
          "Consideration of how spaces are organized, used and experienced.",
      },
      {
        title: "Material & Finish Awareness",
        description:
          "Exploring materials and finishes that contribute to a cohesive interior environment.",
      },
      {
        title: "Connected Execution",
        description:
          "Coordination of agreed interior works around the selected design direction.",
      },
    ],

    closingStatement: "Designed around life.",
  },

  "channel-partnerships": {
    headline: "Shared ambitions.",
    accent: "Meaningful collaboration.",

    introduction:
      "Property partnerships begin with understanding the development, its audience and the objectives of everyone involved.",

    benefits: [
      {
        title: "Developer-focused Approach",
        description:
          "Understanding individual project characteristics and developer requirements.",
      },
      {
        title: "Market Awareness",
        description:
          "Considering property positioning, relevant audiences and communication opportunities.",
      },
      {
        title: "Collaborative Coordination",
        description:
          "Working around mutually agreed responsibilities and partnership objectives.",
      },
      {
        title: "Buyer-oriented Communication",
        description:
          "Supporting communication that helps prospective buyers understand relevant property information.",
      },
    ],

    closingStatement: "Progress through partnership.",
  },

  "property-investment-advisory": {
    headline: "Broader perspectives.",
    accent: "Considered decisions.",

    introduction:
      "Exploring property opportunities begins with understanding individual objectives and the information behind each decision.",

    benefits: [
      {
        title: "Objective-led Guidance",
        description:
          "Property exploration aligned with individual preferences, budgets and investment objectives.",
      },
      {
        title: "Regional Perspective",
        description:
          "Exploring relevant property opportunities across South India and Dubai.",
      },
      {
        title: "Information-focused Approach",
        description:
          "Considering available property information, location characteristics and relevant requirements.",
      },
      {
        title: "Due Diligence Awareness",
        description:
          "Encouraging independent legal, financial and property reviews before investment decisions.",
      },
    ],

    closingStatement: "Perspective before decisions.",
  },
};
