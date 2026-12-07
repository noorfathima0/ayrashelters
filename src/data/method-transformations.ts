
export interface MethodTransformation {
  id: string;
  title: string;
  statement: string;
  description: string;
  background: string;
  foreground: string;
  accent: string;
}

export const methodTransformations: MethodTransformation[] = [
  {
    id: "01",
    title: "IDEA.",
    statement: "Everything begins with a possibility.",
    description:
      "Every meaningful outcome starts with a thought, an ambition or a vision of what could be.",
    background: "#171A19",
    foreground: "#F8F6F1",
    accent: "#C5A572",
  },
  {
    id: "02",
    title: "CLARITY.",
    statement: "Understanding what truly matters.",
    description:
      "Before taking the next step, we seek to understand the purpose, requirements and possibilities behind every vision.",
    background: "#F8F6F1",
    foreground: "#171A19",
    accent: "#806542",
  },
  {
    id: "03",
    title: "STRATEGY.",
    statement: "Giving direction to every decision.",
    description:
      "Thoughtful planning brings structure to possibilities and creates a clearer direction for the journey ahead.",
    background: "#E7E3DC",
    foreground: "#171A19",
    accent: "#806542",
  },
  {
    id: "04",
    title: "EXECUTION.",
    statement: "Turning intention into action.",
    description:
      "A systematic approach connects planning, coordination and attention to detail with meaningful progress.",
    background: "#171A19",
    foreground: "#F8F6F1",
    accent: "#C5A572",
  },
  {
    id: "05",
    title: "REALITY.",
    statement: "Bringing possibilities to life.",
    description:
      "Where vision meets purpose, and thoughtful decisions come together to create meaningful outcomes.",
    background: "#A1845C",
    foreground: "#171A19",
    accent: "#171A19",
  },
];
