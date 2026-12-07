
import type { ServiceSlug } from "@/data/services";

export interface ServiceFocus {
  id: string;
  title: string;
  description: string;
}

export interface ServiceOverviewData {
  headline: string;
  accent: string;
  paragraphs: string[];
  focusAreas: ServiceFocus[];
  closingStatement: string;
}

export const serviceOverviews: Record<
  ServiceSlug,
  ServiceOverviewData
> = {
  construction: {
    headline: "More than construction.",
    accent: "Creating spaces with purpose.",

    paragraphs: [
      "Construction is more than bringing a structure to life. It begins with understanding the vision, requirements and possibilities behind every space.",

      "From residential and commercial construction to renovation and transformation, Ayra Shelters brings together thoughtful planning, quality workmanship and a systematic approach to execution.",
    ],

    focusAreas: [
      {
        id: "01",
        title: "Quality Workmanship",
        description:
          "An emphasis on materials, craftsmanship and attention to detail throughout the construction journey.",
      },
      {
        id: "02",
        title: "Thoughtful Planning",
        description:
          "Understanding requirements and aligning construction activities with the intended purpose of each space.",
      },
      {
        id: "03",
        title: "Systematic Execution",
        description:
          "A structured approach to coordinating activities across different stages of construction.",
      },
    ],

    closingStatement: "Purpose in every detail.",
  },

  "property-documentation": {
    headline: "Beyond paperwork.",
    accent: "Creating greater clarity.",

    paragraphs: [
      "Property documentation plays an important role in construction, development and property-related decisions. Understanding the applicable records and procedures can help clients move forward with greater clarity.",

      "Ayra Shelters provides assistance with property documentation requirements, including E-Khata, building plan approvals, property records and relevant documentation corrections.",
    ],

    focusAreas: [
      {
        id: "01",
        title: "Documentation Clarity",
        description:
          "Helping clients understand the documents and records relevant to their property requirements.",
      },
      {
        id: "02",
        title: "Process Coordination",
        description:
          "Assistance in navigating applicable documentation procedures and approval requirements.",
      },
      {
        id: "03",
        title: "Property Records",
        description:
          "Supporting requirements related to property records, extracts and documentation corrections.",
      },
    ],

    closingStatement: "Clarity before every next step.",
  },

  "rcc-compound-walls": {
    headline: "More than boundaries.",
    accent: "Strength with purpose.",

    paragraphs: [
      "A compound wall is an important element of property infrastructure, helping define boundaries and organize the use of available space.",

      "Ayra Shelters provides reinforced cement concrete compound wall construction solutions based on property requirements, site conditions and applicable structural considerations.",
    ],

    focusAreas: [
      {
        id: "01",
        title: "Structural Considerations",
        description:
          "Considering site conditions and relevant structural requirements when planning boundary solutions.",
      },
      {
        id: "02",
        title: "Defined Boundaries",
        description:
          "Supporting clearly defined property limits based on confirmed site and boundary information.",
      },
      {
        id: "03",
        title: "Planned Execution",
        description:
          "Coordinating construction activities around the requirements of the property and proposed boundary.",
      },
    ],

    closingStatement: "Every boundary has a purpose.",
  },

  "plotted-development": {
    headline: "Beyond available land.",
    accent: "Discovering its potential.",

    paragraphs: [
      "Land development begins with understanding the possibilities of a location, its intended use and the requirements that influence its development.",

      "Ayra Shelters supports planned land development and collaborative development opportunities through arrangements such as Joint Development Agreements and Joint Venture Agreements.",
    ],

    focusAreas: [
      {
        id: "01",
        title: "Land Potential",
        description:
          "Exploring development possibilities based on location, property characteristics and intended use.",
      },
      {
        id: "02",
        title: "Development Planning",
        description:
          "Considering layout requirements, infrastructure needs and relevant development procedures.",
      },
      {
        id: "03",
        title: "Collaborative Opportunities",
        description:
          "Exploring development arrangements aligned with the requirements of participating stakeholders.",
      },
    ],

    closingStatement: "Potential begins with perspective.",
  },

  interiors: {
    headline: "Beyond visual appeal.",
    accent: "Designed around life.",

    paragraphs: [
      "Interior spaces influence how people live, work and experience their surroundings. Thoughtful interiors balance aesthetics with functionality and individual preferences.",

      "Ayra Shelters offers complete interior solutions focused on creating environments that respond to the practical and visual requirements of each client.",
    ],

    focusAreas: [
      {
        id: "01",
        title: "Functional Design",
        description:
          "Considering how spaces are used, organized and experienced in everyday life.",
      },
      {
        id: "02",
        title: "Thoughtful Aesthetics",
        description:
          "Exploring materials, finishes and design elements that contribute to a cohesive interior environment.",
      },
      {
        id: "03",
        title: "Personalized Solutions",
        description:
          "Developing interior concepts around individual preferences, requirements and available space.",
      },
    ],

    closingStatement: "Spaces shaped around people.",
  },

  "channel-partnerships": {
    headline: "Beyond transactions.",
    accent: "Building meaningful connections.",

    paragraphs: [
      "Successful property marketing requires an understanding of the development, its intended audience and the opportunities it presents.",

      "Ayra Shelters collaborates with real estate developers to support property sales and marketing initiatives through channel partnership arrangements.",
    ],

    focusAreas: [
      {
        id: "01",
        title: "Developer Collaboration",
        description:
          "Working with real estate developers to understand their projects and partnership requirements.",
      },
      {
        id: "02",
        title: "Market Positioning",
        description:
          "Supporting property communication around relevant features, audiences and opportunities.",
      },
      {
        id: "03",
        title: "Buyer Engagement",
        description:
          "Helping connect property developments with prospective buyers through sales and marketing initiatives.",
      },
    ],

    closingStatement: "Progress through collaboration.",
  },

  "property-investment-advisory": {
    headline: "Beyond property ownership.",
    accent: "Exploring possibilities.",

    paragraphs: [
      "Property investment decisions involve understanding individual objectives, location preferences, budgets and the characteristics of available opportunities.",

      "Ayra Shelters helps clients explore property investment opportunities across South India and Dubai, with guidance aligned to their individual property requirements.",
    ],

    focusAreas: [
      {
        id: "01",
        title: "Opportunity Exploration",
        description:
          "Exploring property options based on individual preferences, locations and investment objectives.",
      },
      {
        id: "02",
        title: "Market Understanding",
        description:
          "Considering relevant property characteristics and market information when evaluating opportunities.",
      },
      {
        id: "03",
        title: "Informed Decisions",
        description:
          "Encouraging consideration of property information, applicable requirements and independent due diligence.",
      },
    ],

    closingStatement: "Perspective before possibility.",
  },
};
