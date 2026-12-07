
import type { ServiceSlug } from "@/data/services";

export interface CapabilityDetail {
  description: string;
  considerations: string[];
  statement: string;
}

export const serviceCapabilities: Record<
  ServiceSlug,
  Record<string, CapabilityDetail>
> = {
  construction: {
    "Residential Construction": {
      description:
        "Creating residential spaces around individual lifestyles, practical requirements and architectural preferences through thoughtful planning and coordinated construction.",

      considerations: [
        "Residential space planning",
        "Material and finish considerations",
        "Construction coordination",
        "Functional living requirements",
      ],

      statement: "Building spaces to call home.",
    },

    "Commercial Construction": {
      description:
        "Developing commercial environments that respond to business requirements, operational needs and the intended use of the property.",

      considerations: [
        "Commercial space requirements",
        "Functional layouts",
        "Infrastructure considerations",
        "Construction planning",
      ],

      statement: "Spaces built for business.",
    },

    "Villa Construction": {
      description:
        "Creating personalized villa environments that bring together architectural character, comfort and individual living preferences.",

      considerations: [
        "Personalized architectural requirements",
        "Indoor and outdoor relationships",
        "Material and finish preferences",
        "Lifestyle-oriented planning",
      ],

      statement: "Distinctive spaces. Individual character.",
    },

    "Farmhouse Construction": {
      description:
        "Exploring farmhouse construction solutions that respond to the natural surroundings, available land and intended lifestyle requirements.",

      considerations: [
        "Site and landscape considerations",
        "Indoor and outdoor living",
        "Access and infrastructure requirements",
        "Construction planning",
      ],

      statement: "Closer to nature. Built around life.",
    },

    "Renovation & Remodelling": {
      description:
        "Transforming existing properties through considered improvements, updated layouts and renovation solutions aligned with evolving requirements.",

      considerations: [
        "Existing property assessment",
        "Space improvement opportunities",
        "Material and finish upgrades",
        "Renovation coordination",
      ],

      statement: "New possibilities within existing spaces.",
    },

    "Interior Works": {
      description:
        "Supporting construction and renovation projects with interior works that bring together functional requirements and visual preferences.",

      considerations: [
        "Interior space requirements",
        "Material and finish coordination",
        "Functional improvements",
        "Interior execution planning",
      ],

      statement: "Bringing every detail together.",
    },
  },

  "property-documentation": {
    "E-Khata Assistance": {
      description:
        "Assistance with understanding and navigating applicable E-Khata documentation requirements and procedures.",

      considerations: [
        "Existing property records",
        "Applicable documentation requirements",
        "Application assistance",
        "Relevant authority procedures",
      ],

      statement: "Clarity in property records.",
    },

    "Building Plan Approval": {
      description:
        "Supporting clients in understanding building plan approval requirements and coordinating relevant documentation procedures.",

      considerations: [
        "Property and building information",
        "Required documentation",
        "Applicable approval procedures",
        "Coordination with relevant professionals",
      ],

      statement: "Preparation before progress.",
    },

    "Encumbrance Certificate (EC) Extracts": {
      description:
        "Assistance with obtaining relevant encumbrance certificate extracts as part of property documentation requirements.",

      considerations: [
        "Property identification details",
        "Relevant record periods",
        "Document request procedures",
        "Property record requirements",
      ],

      statement: "Understanding property records.",
    },

    "Title Deed Documentation": {
      description:
        "Supporting documentation requirements related to property title deeds and associated property records.",

      considerations: [
        "Existing title documents",
        "Supporting property records",
        "Documentation coordination",
        "Independent legal review where required",
      ],

      statement: "Documentation with greater clarity.",
    },

    "Document Corrections": {
      description:
        "Assistance with understanding discrepancies in property documents and exploring applicable correction procedures.",

      considerations: [
        "Existing document review",
        "Identification of discrepancies",
        "Supporting records",
        "Applicable correction procedures",
      ],

      statement: "Attention to the details that matter.",
    },

    "Property-related Legal Assistance": {
      description:
        "Supporting property-related documentation and legal coordination requirements, including referrals to qualified professionals where necessary.",

      considerations: [
        "Understanding the property concern",
        "Relevant supporting documentation",
        "Applicable procedures",
        "Qualified legal assistance where required",
      ],

      statement: "A clearer way forward.",
    },
  },

  "rcc-compound-walls": {
    "RCC Compound Wall Construction": {
      description:
        "Reinforced cement concrete compound wall construction solutions planned around confirmed property boundaries, site conditions and relevant structural requirements.",

      considerations: [
        "Property boundary confirmation",
        "Site and ground conditions",
        "Structural design requirements",
        "Material considerations",
        "Construction coordination",
        "Applicable permissions",
      ],

      statement: "Defining boundaries with purpose.",
    },
  },

  "plotted-development": {
    "Land Development": {
      description:
        "Exploring planned land development opportunities through an understanding of site characteristics, intended use and relevant infrastructure requirements.",

      considerations: [
        "Land and location assessment",
        "Layout planning requirements",
        "Infrastructure considerations",
        "Applicable development procedures",
      ],

      statement: "Transforming land into possibilities.",
    },

    "Joint Development Agreements (JDA)": {
      description:
        "Exploring collaborative development arrangements between landowners and development stakeholders based on mutually agreed requirements.",

      considerations: [
        "Landowner requirements",
        "Development objectives",
        "Commercial arrangement discussions",
        "Independent legal and financial review",
      ],

      statement: "Creating opportunities together.",
    },

    "Joint Venture Agreements (JVA)": {
      description:
        "Exploring joint venture opportunities that bring together participating stakeholders, development objectives and collaborative arrangements.",

      considerations: [
        "Stakeholder objectives",
        "Development feasibility",
        "Proposed responsibilities",
        "Professional agreement review",
      ],

      statement: "Shared vision. Collaborative progress.",
    },
  },

  interiors: {
    "Complete Interior Solutions": {
      description:
        "Creating interior environments that bring together functionality, aesthetics, materials and individual preferences through a coordinated approach.",

      considerations: [
        "Space planning",
        "Design and style preferences",
        "Material and finish selection",
        "Furniture and storage requirements",
        "Lighting considerations",
        "Interior execution coordination",
      ],

      statement: "Designed around the way you live.",
    },
  },

  "channel-partnerships": {
    "Real Estate Sales": {
      description:
        "Supporting real estate developers with property sales initiatives and communication with prospective buyers.",

      considerations: [
        "Development information",
        "Buyer requirements",
        "Property presentation",
        "Sales coordination",
      ],

      statement: "Connecting properties with people.",
    },

    "Property Marketing": {
      description:
        "Supporting property marketing initiatives through an understanding of the development, its positioning and intended audience.",

      considerations: [
        "Property positioning",
        "Target audience requirements",
        "Project communication",
        "Marketing coordination",
      ],

      statement: "Making opportunities more visible.",
    },

    "Developer Partnerships": {
      description:
        "Exploring collaborative relationships with real estate developers to support agreed property sales and marketing objectives.",

      considerations: [
        "Developer requirements",
        "Project information",
        "Partnership arrangements",
        "Collaborative sales objectives",
      ],

      statement: "Growing through meaningful partnerships.",
    },
  },

  "property-investment-advisory": {
    "South India Property Investment": {
      description:
        "Helping clients explore property opportunities across South India based on individual preferences, budgets and property objectives.",

      considerations: [
        "Preferred locations",
        "Budget and property objectives",
        "Available property opportunities",
        "Independent property due diligence",
      ],

      statement: "Discover opportunities closer to home.",
    },

    "Dubai Property Investment": {
      description:
        "Helping clients explore property opportunities in Dubai while considering individual requirements and relevant market information.",

      considerations: [
        "Location and property preferences",
        "Investment objectives",
        "Applicable ownership requirements",
        "Independent legal and financial advice",
      ],

      statement: "Explore possibilities beyond borders.",
    },
  },
};
