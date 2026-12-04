
import type { Project } from "@/types/project";

const projectList = [
  {
    title: "BKR Pratham",
    slug: "bkr-pratham",
    location: "Shettinayakanahalli, near Bogadi, Mysore",
  },
  {
    title: "Skilltech Silverdale",
    slug: "skilltech-silverdale",
    location: "Vijayanagar 4th Stage, Mysore",
  },
  {
    title: "Yeshwanth Nature Nest",
    slug: "yeshwanth-nature-nest",
    location: "Hunsur Road, Ilwala, Mysore",
  },
  {
    title: "DSS Enclave",
    slug: "dss-enclave",
    location: "Thaluru Cross, Kadakola, Mysore",
  },
  {
    title: "Desire Space",
    slug: "desire-space",
    location: "Belagola, Mandya District",
  },
  {
    title: "Sai Enclave",
    slug: "sai-enclave",
    location: "Maratikyathanahalli, near Bogadi, Mysore",
  },
  {
    title: "Sai Vaikuntam",
    slug: "sai-vaikuntam",
    location: "Beerihundi, near Bogadi, Mysore",
  },
  {
    title: "Green Builders",
    slug: "green-builders",
    location: "Jettihundi, near Bogadi, Mysore",
  },
  {
    title: "Green Valley",
    slug: "green-valley",
    location: "Near Vijayanagar 4th Stage, Mysore",
  },
  {
    title: "Valley View",
    slug: "valley-view",
    location: "Jayapura, Mysore",
  },
  {
    title: "Whispering Birds",
    slug: "whispering-birds",
    location: "Ramanahalli, Mysore",
  },
  {
    title: "Samruddh Farms",
    slug: "samruddh-farms",
    location: "Nagarhole Road, Hunsur",
  },
  {
    title: "Samruddh Enclave",
    slug: "samruddh-enclave",
    location: "Off Hunsur-Mysore Highway, Bannikuppe",
  },
  {
    title: "Samruddh Residency",
    slug: "samruddh-residency",
    location: "H.D. Kote, Handpost, Mysore District",
  },
];

export const projects: Project[] = projectList.map(
  (project, index) => ({
    ...project,
    id: String(index + 1).padStart(2, "0"),
    coverImage: "/images/projects/placeholder.png",
    gallery: [],
    featured: index < 3,
  })
);

export const featuredProjects = projects.filter(
  (project) => project.featured
);
