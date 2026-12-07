
import { services } from "@/data/services";

export interface ConversationQuestion {
  id: string;
  label: string;
  type: "select" | "text" | "date";
  options?: string[];
  placeholder?: string;
  required?: boolean;
}

export interface ConversationOption {
  id: string;
  title: string;
  description: string;
  questions: ConversationQuestion[];
}

const timelineOptions = [
  "As soon as possible",
  "Within 1–3 months",
  "Within 3–6 months",
  "After 6 months",
  "Just exploring",
];

const propertyTypes = [
  "Residential",
  "Commercial",
  "Villa",
  "Farmhouse",
  "Other",
];

const serviceQuestions: Record<
  string,
  ConversationQuestion[]
> = {
  construction: [
    {
      id: "construction-type",
      label: "What would you like to build?",
      type: "select",
      options: [
        "Residential Construction",
        "Commercial Construction",
        "Villa Construction",
        "Farmhouse Construction",
        "Renovation & Remodelling",
        "Other",
      ],
      required: true,
    },
    {
      id: "land-availability",
      label: "Do you already own the property or land?",
      type: "select",
      options: [
        "Yes",
        "No",
        "Currently exploring",
      ],
    },
    {
      id: "location",
      label: "Preferred project location",
      type: "text",
      placeholder: "Enter city or locality",
    },
    {
      id: "timeline",
      label: "When would you like to begin?",
      type: "select",
      options: timelineOptions,
    },
  ],

  "property-documentation": [
    {
      id: "documentation-type",
      label: "What assistance do you require?",
      type: "select",
      options: [
        "E-Khata Assistance",
        "Building Plan Approval",
        "Encumbrance Certificate (EC)",
        "Title Deed Documentation",
        "Document Corrections",
        "Property-related Legal Assistance",
        "Not sure yet",
      ],
      required: true,
    },
    {
      id: "location",
      label: "Property location",
      type: "text",
      placeholder: "Enter property locality",
    },
  ],

  "rcc-compound-walls": [
    {
      id: "property-type",
      label: "What type of property is this for?",
      type: "select",
      options: propertyTypes,
      required: true,
    },
    {
      id: "boundary-length",
      label: "Approximate boundary length",
      type: "text",
      placeholder: "For example, 200 running feet",
    },
    {
      id: "location",
      label: "Property location",
      type: "text",
      placeholder: "Enter city or locality",
    },
  ],

  "plotted-development": [
    {
      id: "development-type",
      label: "What are you interested in?",
      type: "select",
      options: [
        "Land Development",
        "Joint Development Agreement (JDA)",
        "Joint Venture Agreement (JVA)",
        "Exploring development opportunities",
      ],
      required: true,
    },
    {
      id: "land-area",
      label: "Approximate land area",
      type: "text",
      placeholder: "For example, 2 acres",
    },
    {
      id: "location",
      label: "Land location",
      type: "text",
      placeholder: "Enter city or locality",
    },
  ],

  interiors: [
    {
      id: "property-type",
      label: "What type of space are you designing?",
      type: "select",
      options: propertyTypes,
      required: true,
    },
    {
      id: "interior-scope",
      label: "What kind of interior solution do you need?",
      type: "select",
      options: [
        "Complete Interiors",
        "Partial Interiors",
        "Interior Renovation",
        "Design Consultation",
        "Not sure yet",
      ],
    },
    {
      id: "timeline",
      label: "Preferred timeline",
      type: "select",
      options: timelineOptions,
    },
  ],

  "channel-partnerships": [
    {
      id: "partnership-type",
      label: "What would you like to discuss?",
      type: "select",
      options: [
        "Real Estate Sales",
        "Property Marketing",
        "Developer Partnership",
        "Other Collaboration",
      ],
      required: true,
    },
    {
      id: "company",
      label: "Company or organization name",
      type: "text",
      placeholder: "Enter company name",
    },
    {
      id: "location",
      label: "Preferred market or location",
      type: "text",
      placeholder: "Enter market or location",
    },
  ],

  "property-investment-advisory": [
    {
      id: "market",
      label: "Which market interests you?",
      type: "select",
      options: [
        "South India",
        "Dubai",
        "Both",
        "Open to suggestions",
      ],
      required: true,
    },
    {
      id: "objective",
      label: "What is your investment objective?",
      type: "select",
      options: [
        "Long-term Investment",
        "Rental Income",
        "Capital Appreciation",
        "Personal Use",
        "Exploring Opportunities",
      ],
    },
    {
      id: "budget",
      label: "Approximate investment budget",
      type: "text",
      placeholder: "Enter amount and currency",
    },
  ],
};

const serviceDescriptions: Record<string, string> = {
  construction: "Build, renovate or transform a space.",
  "property-documentation":
    "Get assistance with property documentation.",
  "rcc-compound-walls":
    "Define and secure your property boundaries.",
  "plotted-development":
    "Explore land development opportunities.",
  interiors:
    "Create spaces around your lifestyle.",
  "channel-partnerships":
    "Explore professional collaborations.",
  "property-investment-advisory":
    "Discover property investment opportunities.",
};

export const conversationOptions: ConversationOption[] = [
  ...services.map((service) => ({
    id: service.slug,
    title: service.title,
    description:
      serviceDescriptions[service.slug] ??
      service.description,
    questions: serviceQuestions[service.slug] ?? [],
  })),

  {
    id: "property-enquiry",
    title: "Property Enquiry",
    description:
      "Explore available property opportunities.",
    questions: [
      {
        id: "property-preference",
        label: "What are you looking for?",
        type: "select",
        options: [
          "Residential Plot",
          "House",
          "Villa",
          "Commercial Property",
          "Investment Property",
          "Open to suggestions",
        ],
        required: true,
      },
      {
        id: "location",
        label: "Preferred location",
        type: "text",
        placeholder: "Enter preferred city or locality",
      },
      {
        id: "budget",
        label: "Approximate budget",
        type: "text",
        placeholder: "Enter amount and currency",
      },
    ],
  },

  {
    id: "site-visit",
    title: "Schedule a Site Visit",
    description:
      "Request a visit to a property or development.",
    questions: [
      {
        id: "project",
        label: "Which project would you like to visit?",
        type: "text",
        placeholder: "Enter project name",
        required: true,
      },
      {
        id: "preferred-date",
        label: "Preferred visit date",
        type: "date",
      },
      {
        id: "preferred-time",
        label: "Preferred time",
        type: "select",
        options: [
          "Morning",
          "Afternoon",
          "Evening",
          "Flexible",
        ],
      },
    ],
  },

  {
    id: "general-enquiry",
    title: "Something Else",
    description:
      "Let's discuss what's on your mind.",
    questions: [
      {
        id: "subject",
        label: "What would you like to discuss?",
        type: "text",
        placeholder: "Enter enquiry subject",
        required: true,
      },
    ],
  },
];
