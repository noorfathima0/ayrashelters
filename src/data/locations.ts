
export const locations = [
  {
    id: "01",
    name: "Mysore",
    country: "India",
    region: "South India",
    label: "Our Foundation",
    description:
      "Our foundation in construction, property development and real estate services, serving diverse property requirements across the region.",
    coordinates: {
      x: 71.3,
      y: 47.5,
    },
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Mysore+Karnataka+India",
  },
  {
    id: "02",
    name: "Dubai",
    country: "United Arab Emirates",
    region: "Middle East",
    label: "Beyond Borders",
    description:
      "Extending our reach through property investment guidance and real estate opportunities in an international market.",
    coordinates: {
      x: 62.2,
      y: 39.0,
    },
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Dubai+UAE",
  },
] as const;

export type Location = (typeof locations)[number];
