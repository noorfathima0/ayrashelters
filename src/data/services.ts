
export const services = [
  {
    id: "01",
    slug: "construction",
    title: "Construction",
    category: "Building & Transformation",
    description:
      "From new construction to renovation, we create residential and commercial spaces through quality workmanship, thoughtful planning and systematic execution.",

    subServices: [
      "Residential Construction",
      "Commercial Construction",
      "Villa Construction",
      "Farmhouse Construction",
      "Renovation & Remodelling",
      "Interior Works",
    ],

    image: "/images/services/construction.webp",
  },
  {
    id: "02",
    slug: "property-documentation",
    title: "Property Legal & Documentation",
    category: "Property Documentation",
    description:
      "Simplifying property-related documentation through assistance with approvals, property records, corrections and legal documentation requirements.",

    subServices: [
      "E-Khata Assistance",
      "Building Plan Approval",
      "Encumbrance Certificate (EC) Extracts",
      "Title Deed Documentation",
      "Document Corrections",
      "Property-related Legal Assistance",
    ],

    image: "/images/services/documentation.webp",
  },
  {
    id: "03",
    slug: "rcc-compound-walls",
    title: "RCC Compound Walls",
    category: "Structural Solutions",
    description:
      "Providing reinforced cement concrete compound wall construction solutions for property boundaries and development requirements.",

    subServices: [
      "RCC Compound Wall Construction",
    ],

    image: "/images/services/compound-walls.webp",
  },
  {
    id: "04",
    slug: "plotted-development",
    title: "Plotted Development",
    category: "Land & Real Estate Development",
    description:
      "Creating development opportunities through planned land development and collaborative real estate development arrangements.",

    subServices: [
      "Land Development",
      "Joint Development Agreements (JDA)",
      "Joint Venture Agreements (JVA)",
    ],

    image: "/images/services/plotted-development.webp",
  },
  {
    id: "05",
    slug: "interiors",
    title: "Interior Solutions",
    category: "Complete Interior Solutions",
    description:
      "Transforming interior spaces through thoughtful design, functionality and complete interior solutions tailored to individual requirements.",

    subServices: [
      "Complete Interior Solutions",
    ],

    image: "/images/services/interiors.webp",
  },
  {
    id: "06",
    slug: "channel-partnerships",
    title: "Channel Partnerships",
    category: "Real Estate Sales & Marketing",
    description:
      "Collaborating with genuine real estate developers to support property sales and marketing initiatives.",

    subServices: [
      "Real Estate Sales",
      "Property Marketing",
      "Developer Partnerships",
    ],

    image: "/images/services/channel-partnerships.webp",
  },
  {
    id: "07",
    slug: "property-investment-advisory",
    title: "Property Investment Advisory",
    category: "Real Estate Investment Guidance",
    description:
      "Helping clients explore property investment opportunities across South India and Dubai based on their individual requirements.",

    subServices: [
      "South India Property Investment",
      "Dubai Property Investment",
    ],

    image: "/images/services/investment.webp",
  },
] as const;

export type Service = (typeof services)[number];

export type ServiceSlug = Service["slug"];

export type ServiceId = Service["id"];

export function getServiceBySlug(
  slug: string
): Service | undefined {
  return services.find(
    (service) => service.slug === slug
  );
}

export function getServiceById(
  id: string
): Service | undefined {
  return services.find(
    (service) => service.id === id
  );
}