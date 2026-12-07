
import type { ServiceSlug } from "@/data/services";

export interface ProcessStage {
  id: string;
  label: string;
  title: string;
  description: string;
  activities: string[];
}

export const serviceProcesses: Record<
  ServiceSlug,
  ProcessStage[]
> = {
  construction: [
    {
      id: "01",
      label: "Understand",
      title: "Understand Your Requirements",
      description:
        "Begin with a conversation to understand the intended property, individual preferences, budget considerations and construction objectives.",

      activities: [
        "Initial project discussion",
        "Requirement assessment",
        "Scope clarification",
      ],
    },
    {
      id: "02",
      label: "Assess",
      title: "Planning & Assessment",
      description:
        "Explore site conditions, available information and planning requirements to establish a suitable direction for the project.",

      activities: [
        "Site considerations",
        "Planning requirements",
        "Preliminary project assessment",
      ],
    },
    {
      id: "03",
      label: "Prepare",
      title: "Scope & Preparation",
      description:
        "Establish the proposed scope, relevant responsibilities, material considerations and execution requirements before construction begins.",

      activities: [
        "Scope confirmation",
        "Material considerations",
        "Execution preparation",
      ],
    },
    {
      id: "04",
      label: "Execute",
      title: "Coordinated Execution",
      description:
        "Coordinate construction activities around the agreed project scope and relevant technical requirements.",

      activities: [
        "Construction coordination",
        "Workmanship considerations",
        "Progress communication",
      ],
    },
    {
      id: "05",
      label: "Deliver",
      title: "Review & Handover",
      description:
        "Review completed work against the agreed scope and coordinate the applicable project handover requirements.",

      activities: [
        "Completion review",
        "Outstanding work assessment",
        "Handover coordination",
      ],
    },
  ],

  "property-documentation": [
    {
      id: "01",
      label: "Understand",
      title: "Identify Documentation Requirements",
      description:
        "Understand the property-related concern and identify the documentation assistance required.",

      activities: [
        "Property requirement discussion",
        "Existing document identification",
        "Scope clarification",
      ],
    },
    {
      id: "02",
      label: "Review",
      title: "Review Available Information",
      description:
        "Review available property information and identify relevant supporting records or documentation gaps.",

      activities: [
        "Available record assessment",
        "Supporting document requirements",
        "Identification of discrepancies",
      ],
    },
    {
      id: "03",
      label: "Prepare",
      title: "Documentation Preparation",
      description:
        "Coordinate the preparation of relevant information and supporting documents for the applicable procedures.",

      activities: [
        "Document organization",
        "Application requirements",
        "Professional coordination where required",
      ],
    },
    {
      id: "04",
      label: "Coordinate",
      title: "Procedure & Application Assistance",
      description:
        "Assist with applicable documentation procedures and relevant authority requirements.",

      activities: [
        "Application assistance",
        "Procedure coordination",
        "Status communication",
      ],
    },
    {
      id: "05",
      label: "Review",
      title: "Outcome & Next Steps",
      description:
        "Review available outcomes and communicate any outstanding documentation requirements or next steps.",

      activities: [
        "Available outcome review",
        "Outstanding requirements",
        "Further assistance where applicable",
      ],
    },
  ],

  "rcc-compound-walls": [
    {
      id: "01",
      label: "Understand",
      title: "Boundary Requirements",
      description:
        "Understand the intended boundary, property requirements and purpose of the proposed compound wall.",

      activities: [
        "Boundary requirement discussion",
        "Property information",
        "Scope clarification",
      ],
    },
    {
      id: "02",
      label: "Assess",
      title: "Site & Structural Assessment",
      description:
        "Consider confirmed boundary information, site conditions and relevant structural design requirements.",

      activities: [
        "Site condition assessment",
        "Boundary confirmation",
        "Qualified structural input where required",
      ],
    },
    {
      id: "03",
      label: "Prepare",
      title: "Construction Preparation",
      description:
        "Establish the agreed construction scope, applicable design requirements and execution considerations.",

      activities: [
        "Scope confirmation",
        "Material planning",
        "Site preparation requirements",
      ],
    },
    {
      id: "04",
      label: "Execute",
      title: "Compound Wall Construction",
      description:
        "Coordinate construction activities according to the agreed scope and applicable structural requirements.",

      activities: [
        "Construction coordination",
        "Workmanship considerations",
        "Progress communication",
      ],
    },
    {
      id: "05",
      label: "Review",
      title: "Completion Review",
      description:
        "Review the completed boundary work against the agreed scope and identify applicable completion requirements.",

      activities: [
        "Completion assessment",
        "Outstanding work review",
        "Handover coordination",
      ],
    },
  ],

  "plotted-development": [
    {
      id: "01",
      label: "Discover",
      title: "Understand Land & Objectives",
      description:
        "Understand the land characteristics, ownership information and intended development objectives.",

      activities: [
        "Landowner discussion",
        "Property information",
        "Development objectives",
      ],
    },
    {
      id: "02",
      label: "Explore",
      title: "Development Possibilities",
      description:
        "Explore potential development directions based on available information, location and applicable requirements.",

      activities: [
        "Location considerations",
        "Preliminary feasibility",
        "Development requirements",
      ],
    },
    {
      id: "03",
      label: "Plan",
      title: "Planning & Collaboration",
      description:
        "Consider layout requirements, infrastructure needs and potential collaborative development arrangements.",

      activities: [
        "Development planning",
        "Stakeholder discussions",
        "Professional documentation review",
      ],
    },
    {
      id: "04",
      label: "Coordinate",
      title: "Development Coordination",
      description:
        "Coordinate agreed development activities subject to applicable permissions and project arrangements.",

      activities: [
        "Development preparation",
        "Infrastructure coordination",
        "Progress communication",
      ],
    },
    {
      id: "05",
      label: "Review",
      title: "Development Milestone Review",
      description:
        "Review agreed development milestones and identify applicable outstanding requirements.",

      activities: [
        "Milestone assessment",
        "Outstanding requirement review",
        "Next-stage coordination",
      ],
    },
  ],

  interiors: [
    {
      id: "01",
      label: "Discover",
      title: "Understand Your Lifestyle",
      description:
        "Understand how the space will be used, individual preferences and the desired interior experience.",

      activities: [
        "Lifestyle and requirement discussion",
        "Space assessment",
        "Budget considerations",
      ],
    },
    {
      id: "02",
      label: "Concept",
      title: "Explore Design Direction",
      description:
        "Explore interior concepts, functional layouts and visual directions aligned with the requirements.",

      activities: [
        "Space planning",
        "Style exploration",
        "Design preferences",
      ],
    },
    {
      id: "03",
      label: "Refine",
      title: "Materials & Scope",
      description:
        "Refine the proposed interior scope and consider relevant materials, finishes and functional requirements.",

      activities: [
        "Material considerations",
        "Finish preferences",
        "Scope confirmation",
      ],
    },
    {
      id: "04",
      label: "Create",
      title: "Interior Execution",
      description:
        "Coordinate agreed interior activities and installations around the selected design direction.",

      activities: [
        "Interior work coordination",
        "Installation planning",
        "Detail and finish considerations",
      ],
    },
    {
      id: "05",
      label: "Deliver",
      title: "Final Review & Handover",
      description:
        "Review completed interior works against the agreed scope and coordinate final handover requirements.",

      activities: [
        "Interior completion review",
        "Outstanding detail assessment",
        "Handover coordination",
      ],
    },
  ],

  "channel-partnerships": [
    {
      id: "01",
      label: "Connect",
      title: "Understand the Development",
      description:
        "Understand the developer, project information and intended sales or marketing objectives.",

      activities: [
        "Developer discussion",
        "Project information",
        "Partnership requirements",
      ],
    },
    {
      id: "02",
      label: "Assess",
      title: "Opportunity Assessment",
      description:
        "Consider the development's positioning, intended audience and potential partnership opportunities.",

      activities: [
        "Property positioning",
        "Audience considerations",
        "Partnership assessment",
      ],
    },
    {
      id: "03",
      label: "Align",
      title: "Partnership Alignment",
      description:
        "Discuss the proposed responsibilities, commercial arrangements and agreed sales or marketing scope.",

      activities: [
        "Scope discussion",
        "Commercial arrangement review",
        "Responsibility alignment",
      ],
    },
    {
      id: "04",
      label: "Engage",
      title: "Sales & Marketing Coordination",
      description:
        "Support agreed property communication, buyer engagement and marketing initiatives.",

      activities: [
        "Property presentation",
        "Buyer engagement",
        "Sales coordination",
      ],
    },
    {
      id: "05",
      label: "Review",
      title: "Partnership Progress Review",
      description:
        "Review partnership activities and discuss opportunities for further coordination.",

      activities: [
        "Activity review",
        "Developer communication",
        "Next-stage planning",
      ],
    },
  ],

  "property-investment-advisory": [
    {
      id: "01",
      label: "Understand",
      title: "Understand Your Objectives",
      description:
        "Understand your property preferences, budget, preferred locations and investment objectives.",

      activities: [
        "Investment objective discussion",
        "Budget considerations",
        "Location preferences",
      ],
    },
    {
      id: "02",
      label: "Explore",
      title: "Explore Property Opportunities",
      description:
        "Explore available property opportunities aligned with the identified requirements.",

      activities: [
        "Property exploration",
        "Location considerations",
        "Available opportunity information",
      ],
    },
    {
      id: "03",
      label: "Compare",
      title: "Evaluate Relevant Options",
      description:
        "Consider property characteristics and available information to help compare potential opportunities.",

      activities: [
        "Property feature comparison",
        "Budget alignment",
        "Market information considerations",
      ],
    },
    {
      id: "04",
      label: "Review",
      title: "Due Diligence Considerations",
      description:
        "Identify relevant documentation, ownership and independent professional review requirements before making decisions.",

      activities: [
        "Property documentation considerations",
        "Independent legal review",
        "Independent financial advice",
      ],
    },
    {
      id: "05",
      label: "Decide",
      title: "Next-Step Guidance",
      description:
        "Discuss potential next steps based on the client's individual decision and applicable property requirements.",

      activities: [
        "Client decision discussion",
        "Applicable next steps",
        "Further coordination where agreed",
      ],
    },
  ],
};
