
export interface FrameworkStage {
  id: string;
  title: string;
  headline: string;
  accent: string;
  description: string;
  focusAreas: string[];
  outcome: string;
}

export const methodFramework: FrameworkStage[] = [
  {
    id: "01",
    title: "Discover",
    headline: "Understanding",
    accent: "before acting.",
    description:
      "Every engagement begins with understanding the vision, requirements and expectations behind it. We explore the possibilities before establishing a direction.",
    focusAreas: [
      "Understanding individual requirements",
      "Identifying opportunities and considerations",
      "Establishing initial objectives",
      "Understanding the project context",
    ],
    outcome: "A clearer understanding of the vision.",
  },
  {
    id: "02",
    title: "Strategize",
    headline: "Giving possibilities",
    accent: "a direction.",
    description:
      "We bring together relevant information, practical considerations and individual objectives to explore an approach aligned with the requirements.",
    focusAreas: [
      "Evaluating available approaches",
      "Identifying practical considerations",
      "Aligning expectations and priorities",
      "Establishing a strategic direction",
    ],
    outcome: "A purposeful direction for the journey.",
  },
  {
    id: "03",
    title: "Plan",
    headline: "Turning direction",
    accent: "into structure.",
    description:
      "Thoughtful planning connects the broader vision with practical requirements. We consider the activities, resources and coordination needed to move forward.",
    focusAreas: [
      "Defining the scope of work",
      "Planning activities and milestones",
      "Considering resources and requirements",
      "Coordinating relevant stakeholders",
    ],
    outcome: "A structured approach to execution.",
  },
  {
    id: "04",
    title: "Execute",
    headline: "Moving forward",
    accent: "with intention.",
    description:
      "Execution brings planning into practice through coordination, attention to detail and a systematic approach to the agreed requirements.",
    focusAreas: [
      "Coordinating planned activities",
      "Monitoring progress and requirements",
      "Maintaining attention to detail",
      "Addressing evolving considerations",
    ],
    outcome: "Meaningful progress towards the objective.",
  },
  {
    id: "05",
    title: "Deliver",
    headline: "Bringing purpose",
    accent: "to life.",
    description:
      "The final stage brings together the outcomes of the engagement, reviewing the agreed requirements and establishing clarity around completion and next steps.",
    focusAreas: [
      "Reviewing agreed requirements",
      "Evaluating completed activities",
      "Coordinating relevant handover details",
      "Discussing the next steps",
    ],
    outcome: "An outcome aligned with the agreed vision.",
  },
];
