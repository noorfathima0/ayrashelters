
export const siteConfig = {
  name: "Ayra Shelters",
  tagline: "Building Beyond Boundaries",

  logo: "/images/brand/logo.webp",
  logowhite: "/images/brand/logowhite.webp",

  contact: {
    phone: "+917892822219",
    whatsapp: "918778785266",
    email: "info@ayrashelters.com",
    address:
      "No. 2760, 2nd Floor, Mahamane Circle, Dattagalli, Mysore - 570033, Karnataka, India",
  },

  social: {
    facebook:
      "https://www.facebook.com/profile.php?id=61586074894447",
    instagram: "https://www.instagram.com/ayrashelters/",
    linkedin: "https://www.linkedin.com/in/ayrashelters/",
    youtube: "https://www.youtube.com/@ayrashelters",
    x: "https://x.com/ayrashelters",
  },

  navigation: [
    { label: "Discover", href: "/discover" },
    { label: "Expertise", href: "/expertise" },
    { label: "Project Atlas", href: "/projects" },
    { label: "Our Method", href: "/our-method" },
    { label: "Let's Build", href: "/contact" },
  ],
} as const;
