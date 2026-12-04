export type ProjectStatus =
  | "completed"
  | "ongoing"
  | "upcoming";

export type ProjectCategory =
  | "Residential"
  | "Commercial"
  | "Villa"
  | "Farmhouse"
  | "Plotted Development"
  | "Renovation"
  | "Interiors"
  | "Infrastructure";

export interface Project {
  id: string;
  slug: string;
  title: string;
  category?: ProjectCategory;
  status?: ProjectStatus;
  location: string;
  description?: string;
  reraNumber?: string;
  reraRegistered?: boolean;

  coverImage: string;
  gallery: string[];

  featured: boolean;
  isDemo?: boolean;

  area?: string;
  year?: string;
  client?: string;
  brochure?: string;
  mapUrl?: string;

  specifications?: {
    label: string;
    value: string;
  }[];
}