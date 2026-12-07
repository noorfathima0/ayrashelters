
export const contactDetails = {
  company: "Ayra Shelters",

  phone: {
    display: "+91 78928 22219",
    href: "tel:+917892822219",
  },

  whatsapp: {
    display: "+91 87787 85266",
    number: "918778785266",
    href: "https://wa.me/918778785266",
  },

  email: {
    display: "info@ayrashelters.com",
    href: "mailto:info@ayrashelters.com",
  },

  address: {
    line1: "No. 2760, 2nd Floor",
    line2: "Mahamane Circle, Dattagalli",
    city: "Mysore",
    state: "Karnataka",
    postalCode: "570033",
    country: "India",
  },

  socialLinks: [
    {
      name: "Instagram",
      href: "https://www.instagram.com/ayrashelters/",
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com/profile.php?id=61586074894447",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/ayrashelters/",
    },
    {
      name: "YouTube",
      href: "https://www.youtube.com/@ayrashelters",
    },
    {
      name: "X",
      href: "https://x.com/ayrashelters",
    },
  ],
} as const;

export function createWhatsAppLink(message: string) {
  return `${contactDetails.whatsapp.href}?text=${encodeURIComponent(message)}`;
}
