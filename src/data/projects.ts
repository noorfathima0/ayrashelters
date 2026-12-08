
import type {
  Project,
  ProjectStatus,
  ProjectCategory,
} from "@/types/project";

const placeholder =
  "/images/projects/placeholder.png";

type ProjectEntry = Omit<
  Project,
  "coverImage" | "gallery" | "relationship"
> & {
  relationship?: Project["relationship"];
};

const projectList: ProjectEntry[] = [
  // =====================================
  // 01 — SAMRUDH FARMS
  // =====================================

  {
    id: "01",
    slug: "samrudh-weekend-nature",
    title: "Samrudh Farms — Weekend Nature",

    category: "farmland",
    status: "running",
    featured: true,
    featuredOrder: 1,

    developer: "Samrudh Farms",

    location: "Nagarahole – H.D. Kote Road, Hunsur",
    region: "Hunsur",

    description:
      "A countryside farmland project offering plantation-based living, recreational facilities and opportunities to create a personal retreat surrounded by nature.",

    totalPlots: 56,

    plotSizes: [
      "5.5 Guntas",
      "Up to 8.35 Guntas",
    ],

    highlights: [
      "Managed farmland concept",
      "Plantation package",
      "Individual bamboo fencing",
      "Drip irrigation",
      "Internal layout roads",
      "Electrical line provision",
      "Security arrangements",
    ],

    amenities: [
      "Swimming Pool",
      "Clubhouse",
      "Indoor Games",
      "Gymnasium",
      "Dining Area",
      "Party Area",
      "Cycling Track",
      "Landscaped Gardens",
      "Amphitheatre",
      "Walking Pathways",
      "Children's Play Area",
      "Party Lawns",
      "Goshala",
    ],

    connectivity: [
      {
        landmark: "Hunsur Town",
        distance: "3.5 km",
      },
      {
        landmark: "Nagarahole Forest",
        distance: "9 km",
      },
      {
        landmark: "Mysore",
        distance: "40 km",
      },
      {
        landmark: "Kabini Backwaters",
        distance: "40 km",
      },
      {
        landmark: "Madikeri",
        distance: "78 km",
      },
    ],
  },

  // =====================================
  // 02 — SAMRUDH ENCLAVE
  // =====================================

  {
    id: "02",
    slug: "samrudh-enclave",
    title: "Samrudh Enclave",

    category: "residential",
    status: "running",
    featured: true,
    featuredOrder: 2,

    developer: "Samrudh Properties",

    location:
      "Bannikuppe Village, Off Hunsur–Mysore Highway",

    region: "Hunsur",

    description:
      "A planned residential layout offering multiple plot configurations, essential infrastructure and community amenities along the Hunsur–Mysore corridor.",

    plotSizes: [
      "20 × 30 ft",
      "30 × 40 ft",
      "Odd-sized plots",
    ],

    approvals: ["DTCP"],

    highlights: [
      "Planned residential layout",
      "Multiple plot configurations",
      "Dedicated commercial site",
      "Bank loan facility indicated",
    ],

    amenities: [
      "Gated Community",
      "Entrance Arch",
      "Concrete Roads",
      "Street Lights",
      "Water Supply",
      "Avenue Plantation",
      "Landscaped Garden",
      "Children's Play Area",
      "Sanitary Connection",
      "Underground Drainage",
      "Civic Amenities",
      "Dedicated Park",
    ],

    connectivity: [
      {
        landmark: "Hunsur",
        distance: "6 km",
      },
      {
        landmark: "Yelawala",
        distance: "22 km",
      },
      {
        landmark: "Mysore",
        distance: "35 km",
      },
    ],
  },

  // =====================================
  // 03 — GREEN VALLEY
  // =====================================

  {
    id: "03",
    slug: "green-valley",
    title: "Green Valley",

    category: "unclassified",
    status: "upcoming",
    featured: true,
    featuredOrder: 3,

    location: "Near Vijayanagar 4th Stage, Mysore",
    region: "Mysore",

    description:
      "An upcoming project. Further project information will be available following the official announcement.",
  },

  // =====================================
  // 04 — SAI VAINKUNTAM
  // =====================================

  {
    id: "04",
    slug: "sai-vainkuntam-enclave",
    title: "Sai Vainkuntam Enclave",

    category: "residential",
    status: "running",
    featured: false,

    referenceCode: "BGDSR005",

    location:
      "Beerihundi, Bogadi–Gaddige Road, Mysore",

    region: "Mysore",

    description:
      "A residential plotted layout located near Beerihundi, offering multiple plot configurations and connectivity to Mysore.",

    approvals: ["DTCP"],

    plotSizes: [
      "30 × 40 ft",
      "30 × 50 ft",
    ],

    facing: [
      "East",
      "North",
      "South",
    ],

    highlights: [
      "Ready for registration",
      "E-Khata ready",
      "Bank loan facility indicated",
    ],

    connectivity: [
      {
        landmark: "Bogadi–Gaddige Main Road",
        distance: "1 km",
      },
      {
        landmark: "Mysore Palace",
        distance: "30 minutes",
      },
      {
        landmark: "Railway Station",
        distance: "25 minutes",
      },
      {
        landmark: "St. Francis Public School",
        distance: "3 km",
      },
      {
        landmark: "St. Francis Hospital",
        distance: "3 km",
      },
    ],
  },

  // =====================================
  // 05 — GREEN BUILDERS
  // =====================================

  {
    id: "05",
    slug: "green-builders",
    title: "Green Builder's Layout",

    category: "residential",
    status: "running",
    featured: false,

    referenceCode: "BGDSR002",

    location:
      "Jettihundi, Bogadi–Gaddige Road, Mysore",

    region: "Mysore",

    description:
      "A residential plotted development in Jettihundi with access to Mysore's road network and surrounding residential areas.",

    approvals: ["DTCP"],

    plotSizes: [
      "30 × 40 ft",
      "30 × 50 ft",
    ],

    facing: ["North", "South"],

    highlights: [
      "Developed surrounding area",
      "Ready for registration",
      "E-Khata ready",
      "Bank loan facility indicated",
    ],

    connectivity: [
      {
        landmark: "Bogadi Signal",
        distance: "10 minutes",
      },
      {
        landmark: "Railway Station",
        distance: "25 minutes",
      },
      {
        landmark: "City Bus Stand",
        distance: "20 minutes",
      },
      {
        landmark: "St. Francis School",
        distance: "Nearby",
      },
    ],
  },

  // =====================================
  // 06 — VALLEY VIEW
  // =====================================

  {
    id: "06",
    slug: "valley-view",
    title: "Valley View Layout",

    category: "residential",
    status: "running",
    featured: false,

    referenceCode: "JPRSR001",

    location:
      "Mahadevapura Village, Jayapura, H.D. Kote Road",

    region: "Mysore",

    description:
      "A residential layout near Jayapura offering different plot configurations and access to the H.D. Kote Road corridor.",

    approvals: ["DTCP"],

    plotSizes: [
      "30 × 40 ft",
      "30 × 50 ft",
      "40 × 60 ft",
    ],

    facing: [
      "East",
      "North",
      "South",
    ],

    highlights: [
      "Ready for construction",
      "Ready for registration",
      "E-Khata ready",
      "Bank loan facility indicated",
    ],

    connectivity: [
      {
        landmark: "H.D. Kote Road",
        distance: "500 metres",
      },
      {
        landmark: "Mysore Palace",
        distance: "25 minutes",
      },
      {
        landmark: "Railway Station",
        distance: "20 minutes",
      },
      {
        landmark: "CNM Public School",
        distance: "Nearby",
      },
    ],
  },

  // =====================================
  // 07 — SAMRUDH RESIDENCY
  // =====================================

  {
    id: "07",
    slug: "samrudh-residency",
    title: "Samrudh Residency",

    category: "unclassified",
    status: "upcoming",
    featured: false,

    location:
      "H.D. Kote, Handpost, Mysore District",

    region: "H.D. Kote",

    description:
      "An upcoming project. Additional information will be available following the official project announcement.",
  },

  // =====================================
  // 08 — BKR PRATHAM
  // =====================================

  {
    id: "08",
    slug: "bkr-pratham",
    title: "BKR Pratham",

    category: "residential",
    status: "closed",
    featured: false,

    location:
      "Shettnayakanahalli, near Jettihundi, Mysore",

    region: "Mysore",

    description:
      "A gated residential plotted layout situated near Jettihundi in the Mysore region.",

    totalArea: "3.5 Acres",

    approvals: ["DTCP"],
    reraRegistered: true,

    plotSizes: ["30 × 40 ft"],
    facing: ["East"],

    highlights: [
      "Gated community",
      "Civic amenity provision",
    ],

    amenities: [
      "Children's Play Area",
    ],

    connectivity: [
      {
        landmark: "Bogadi Signal",
        distance: "15 minutes",
      },
      {
        landmark: "Peripheral Ring Road",
        distance: "1 minute",
      },
      {
        landmark: "Mysore Palace",
        distance: "25 minutes",
      },
      {
        landmark: "Railway Station",
        distance: "25 minutes",
      },
    ],
  },

  // =====================================
  // 09 — FLOWING WATERS
  // =====================================

  {
    id: "09",
    slug: "flowing-waters",
    title: "Flowing Waters",

    category: "mixed-use",
    status: "closed",
    featured: false,

    location:
      "Chandagala Road, Srirangapatna",

    region: "Srirangapatna",

    description:
      "A plotted layout near the Bangalore–Mysore Express Highway, described as suitable for residential and commercial requirements.",

    plotSizes: ["30 × 40 ft"],
    facing: ["West"],

    approvals: [
      "Srirangapatna Purasabhe Town Planning",
    ],

    highlights: [
      "Purasabhe Form-3 Khata",
      "Express Highway connectivity",
    ],

    connectivity: [
      {
        landmark: "Manipal Signal Hospital",
        distance: "7 km",
      },
    ],

    mapUrl:
      "https://maps.app.goo.gl/e6NdpB5RFMVrUe1W6",
  },

  // =====================================
  // 10 — FOUNDATION GREEN GRASS
  // =====================================

  {
    id: "10",
    slug: "foundation-green-grass",
    title: "Foundation Green Grass",

    category: "farmland",
    status: "closed",
    featured: false,

    location:
      "Manuganahalli, Hunsur Road, near Mysore",

    region: "Mysore",

    description:
      "A managed farmland development near Hunsur Road with gated access and developed plots.",

    totalArea: "3 Acres",
    totalPlots: 30,

    approvals: ["DTCP"],

    plotSizes: ["8,000 sq. ft."],

    highlights: [
      "Managed farmland",
      "Developed plots",
      "Gated community",
    ],

    connectivity: [
      {
        landmark: "Hunsur Road",
        distance: "1.5 km",
      },
      {
        landmark: "Yelwala Bus Stand",
        distance: "15 minutes",
      },
    ],
  },

  // =====================================
  // 11 — KARUKNALLI PREMIUM PLOTS
  // =====================================

  {
    id: "11",
    slug: "karuknalli-premium-plots",
    title: "Karuknalli Premium Plots",

    category: "residential",
    status: "closed",
    featured: false,

    referenceCode: "YLWSR001",

    location:
      "Karuknalli, Yelwala–Sagarkatte Road",

    region: "Mysore",

    description:
      "A residential plotted layout near Yelwala with connectivity to major highways and Mysore's surrounding areas.",

    approvals: ["DTCP"],

    plotSizes: ["30 × 40 ft"],

    highlights: [
      "Developed residential plots",
      "Highway connectivity",
    ],

    connectivity: [
      {
        landmark: "Mysore–Mangalore Highway",
        distance: "2 km",
      },
      {
        landmark: "Coorg–Srirangapatna Road",
        distance: "100 metres",
      },
      {
        landmark: "Yelwala Bus Stand",
        distance: "5 minutes",
      },
      {
        landmark: "Brindavan Gardens",
        distance: "15 minutes",
      },
    ],
  },

  // =====================================
  // 12 — DESIRE SPACE
  // =====================================

  {
    id: "12",
    slug: "desire-space",
    title: "Desire Space",

    category: "residential",
    status: "closed",
    featured: false,

    location:
      "Belagola, near Pump House, KRS Road",

    region: "Belagola",

    description:
      "A gated residential plotted development located near KRS Road with multiple plot configurations.",

    totalArea: "10.5 Acres",
    totalPlots: 151,

    approvals: ["DTCP"],

    plotSizes: [
      "60 × 40 ft",
      "30 × 50 ft",
      "30 × 40 ft",
      "Odd-sized plots",
    ],

    highlights: [
      "Gated community",
      "Developed plots",
    ],

    connectivity: [
      {
        landmark: "KRS Road",
        distance: "200 metres",
      },
      {
        landmark: "NH-275 Expressway",
        distance: "500 metres",
      },
      {
        landmark: "Balamuri Waterfalls",
        distance: "5 minutes",
      },
      {
        landmark: "Brindavan Gardens",
        distance: "10 minutes",
      },
    ],
  },

  // =====================================
  // 13 — SKILLTECH SILVERDALE
  // =====================================

  {
    id: "13",
    slug: "skilltech-silverdale",
    title: "Skilltech Silverdale",

    category: "residential",
    status: "closed",
    featured: false,

    location:
      "Vijayanagar 4th Stage, Mysore",

    region: "Mysore",

    description:
      "A gated residential plotted layout in Vijayanagar offering multiple plot configurations and recreational amenities.",

    totalArea: "7.5 Acres",
    totalPlots: 99,

    approvals: ["MUDA"],
    reraRegistered: true,

    plotSizes: [
      "40 × 65 ft",
      "30 × 50 ft",
      "30 × 40 ft",
      "Odd-sized plots",
    ],

    highlights: [
      "Gated community",
      "Civic amenity provision",
    ],

    amenities: [
      "Open Gym",
      "Children's Play Area",
    ],

    connectivity: [
      {
        landmark: "Vijayanagar Ring Road",
        distance: "10 minutes",
      },
      {
        landmark: "Mysore–Coorg Highway",
        distance: "10 minutes",
      },
      {
        landmark: "Mysore Palace",
        distance: "25 minutes",
      },
      {
        landmark: "Railway Station",
        distance: "25 minutes",
      },
    ],
  },

  // =====================================
  // 14 — WHISPERING BIRDS FARM
  // =====================================

  {
    id: "14",
    slug: "whispering-birds-farm",
    title: "Whispering Birds Farm",

    category: "farmland",
    status: "closed",
    featured: false,

    location:
      "Doddkanahalli, Srirangapatna Taluk",

    region: "Srirangapatna",

    description:
      "A managed farmland layout near Mysore offering spacious land configurations within a gated development.",

    totalArea: "24 Acres",
    totalPlots: 25,

    plotSizes: [
      "6,000 sq. ft.",
      "6,300 sq. ft.",
      "6 Guntas",
    ],

    highlights: [
      "Managed farmland",
      "Gated community",
      "Developed plots",
    ],

    connectivity: [
      {
        landmark: "Mahadevapura Ring Road Junction",
        distance: "9 km",
      },
      {
        landmark: "Manipal Hospital",
        distance: "20 minutes",
      },
      {
        landmark: "Narayana Hrudayalaya Hospital",
        distance: "10 minutes",
      },
    ],
  },

  // =====================================
  // 15 — YESHWANTH NATURE NEST
  // =====================================

  {
    id: "15",
    slug: "yeshwanth-nature-nest",
    title: "Yeshwanth Nature Nest",

    category: "residential",
    status: "closed",
    featured: false,

    location:
      "Ngawala, Yelwala–Ngawala MDR Road",

    region: "Mysore",

    description:
      "A residential plotted layout near Hunsur Road with gated access and connectivity to Mysore's industrial and residential areas.",

    totalArea: "2.5 Acres",
    totalPlots: 49,

    approvals: ["MUDA"],
    reraRegistered: true,

    plotSizes: [
      "30 × 40 ft",
      "Odd-sized plots",
    ],

    facing: ["East", "West"],

    highlights: [
      "Developed plots",
      "Gated community",
    ],

    connectivity: [
      {
        landmark: "Hunsur Road",
        distance: "400 metres",
      },
      {
        landmark: "Infosys",
        distance: "15 minutes",
      },
      {
        landmark: "Yelwala Bus Stand",
        distance: "10 minutes",
      },
    ],
  },

  // =====================================
  // 16 — DSS BRINDAVANA
  // =====================================

  {
    id: "16",
    slug: "dss-brindavana",
    title: "DSS Brindavana",

    category: "residential",
    status: "closed",
    featured: false,

    location:
      "Near Thalur Circle, Mysore",

    region: "Mysore",

    description:
      "A residential plotted layout near Thalur Circle with connectivity to Kadakola industrial areas and southern Mysore.",

    totalArea: "2 Acres",
    totalPlots: 37,

    approvals: ["DTCP"],
    reraRegistered: true,

    plotSizes: [
      "30 × 40 ft",
      "Odd-sized plots",
    ],

    highlights: [
      "Developed residential plots",
      "Industrial zone connectivity",
    ],

    connectivity: [
      {
        landmark: "TVS Factory",
        distance: "10 minutes",
      },
      {
        landmark: "Mysore–Ooty Highway",
        distance: "15 minutes",
      },
      {
        landmark: "Mysore Airport",
        distance: "20 minutes",
      },
      {
        landmark: "Mysore Palace",
        distance: "30 minutes",
      },
    ],
  },

  // =====================================
  // 17 — SRI SKANDA SAI ENCLAVE
  // =====================================

  {
    id: "17",
    slug: "sri-skanda-sai-enclave",
    title: "Sri Skanda Sai Enclave",

    category: "residential",
    status: "closed",
    featured: false,

    location:
      "Belagola, near Paper Mill Circle, KRS Road",

    region: "Belagola",

    description:
      "A gated residential plotted layout near KRS Road with multiple plot configurations.",

    totalArea: "3 Acres",
    totalPlots: 56,

    approvals: ["MUDA"],

    plotSizes: [
      "30 × 50 ft",
      "30 × 40 ft",
      "Odd-sized plots",
    ],

    highlights: [
      "Developed plots",
      "Gated community",
    ],

    connectivity: [
      {
        landmark: "KRS Road",
        distance: "50 metres",
      },
      {
        landmark: "NH-275 Expressway",
        distance: "500 metres",
      },
      {
        landmark: "Infosys",
        distance: "15 minutes",
      },
      {
        landmark: "NIE College",
        distance: "10 minutes",
      },
    ],
  },

  // =====================================
  // 18 — DS ENCLAVE
  // =====================================

  {
    id: "18",
    slug: "ds-enclave",
    title: "DS Enclave",

    category: "residential",
    status: "closed",
    featured: false,

    location:
      "Srinagara A Block, Mysore",

    region: "Mysore",

    description:
      "A residential plotted layout located in Srinagara, with access to the JP Nagar Ring Road and nearby educational facilities.",

    approvals: ["MUDA"],

    plotSizes: [
      "30 × 30 ft",
      "30 × 40 ft",
      "30 × 50 ft",
    ],

    facing: [
      "North",
      "South",
      "East",
    ],

    highlights: [
      "Developed surrounding area",
      "City road connectivity",
    ],

    connectivity: [
      {
        landmark: "JP Nagar Ring Road",
        distance: "5 minutes",
      },
      {
        landmark: "Railway Station",
        distance: "20 minutes",
      },
      {
        landmark: "City Bus Stand",
        distance: "20 minutes",
      },
      {
        landmark: "Mysore Airport",
        distance: "10 minutes",
      },
    ],
  },
];

// =====================================
// MASTER PROJECT COLLECTION
// =====================================

export const projects: Project[] =
  projectList.map((project) => ({
    ...project,

    relationship:
      project.relationship ?? "unconfirmed",

    coverImage: placeholder,

    gallery: [],
  }));

// =====================================
// FEATURED PROJECTS
// =====================================

export const featuredProjects = projects
  .filter((project) => project.featured)
  .sort(
    (a, b) =>
      (a.featuredOrder ?? 999) -
      (b.featuredOrder ?? 999)
  );

// =====================================
// STATUS COLLECTIONS
// =====================================

export const runningProjects =
  projects.filter(
    (project) => project.status === "running"
  );

export const upcomingProjects =
  projects.filter(
    (project) => project.status === "upcoming"
  );

export const closedProjects =
  projects.filter(
    (project) => project.status === "closed"
  );

// =====================================
// PROJECT STATISTICS
// =====================================

export const projectStats = {
  total: projects.length,
  running: runningProjects.length,
  upcoming: upcomingProjects.length,
  closed: closedProjects.length,
  featured: featuredProjects.length,
};

// =====================================
// DISPLAY LABELS
// =====================================

export const projectStatusLabels: Record<
  ProjectStatus,
  string
> = {
  running: "Running",
  upcoming: "Upcoming",
  closed: "Closed",
};

export const projectCategoryLabels: Record<
  ProjectCategory,
  string
> = {
  residential: "Residential Plots",
  farmland: "Managed Farmland",
  "mixed-use": "Mixed-use Plots",
  unclassified: "Project Details Awaited",
};

// =====================================
// PROJECT LOOKUP
// =====================================

export function getProjectBySlug(
  slug: string
): Project | undefined {
  return projects.find(
    (project) => project.slug === slug
  );
}

export function getProjectById(
  id: string
): Project | undefined {
  return projects.find(
    (project) => project.id === id
  );
}

export function getProjectsByStatus(
  status: ProjectStatus
): Project[] {
  return projects.filter(
    (project) => project.status === status
  );
}

export function getProjectsByCategory(
  category: ProjectCategory
): Project[] {
  return projects.filter(
    (project) => project.category === category
  );
}

// =====================================
// DYNAMIC FILTER OPTIONS
// =====================================

export const projectRegions = Array.from(
  new Set(
    projects.map((project) => project.region)
  )
).sort();

export const projectCategories = Array.from(
  new Set(
    projects.map((project) => project.category)
  )
);
