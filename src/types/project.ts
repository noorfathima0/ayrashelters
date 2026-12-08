
export type ProjectStatus =
  | "running"
  | "upcoming"
  | "closed";

export type ProjectCategory =
  | "residential"
  | "farmland"
  | "mixed-use"
  | "unclassified";

export type ProjectRelationship =
  | "ayra-development"
  | "channel-partner"
  | "unconfirmed";

export interface ProjectMedia {
  id: string;
  type: "image" | "video";
  src: string;
  alt?: string;
  poster?: string;
}

export interface ProjectConnectivity {
  landmark: string;
  distance: string;
}

export interface Project {
  isDemo: any;
  isDemo: any;
  specifications: boolean;
  id: string;
  slug: string;
  title: string;

  category: ProjectCategory;
  status: ProjectStatus;
  relationship: ProjectRelationship;

  featured: boolean;
  featuredOrder?: number;

  location: string;
  region: string;

  description?: string;
  developer?: string;
  referenceCode?: string;

  totalArea?: string;
  totalPlots?: number;

  plotSizes?: string[];
  facing?: string[];

  approvals?: string[];
  reraRegistered?: true;
  reraNumber?: string;

  highlights?: string[];
  amenities?: string[];
  connectivity?: ProjectConnectivity[];

  coverImage: string;
  gallery: ProjectMedia[];
  previewVideo?: string;
  brochure?: string;

  mapUrl?: string;
}
