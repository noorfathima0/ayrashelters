
import type { ProjectStatus as Status } from "@/types/project";

import {
  projectStatusLabels,
} from "@/data/projects";

interface ProjectStatusProps {
  status: Status;
  dark?: boolean;
}

const statusStyles = {
  running: {
    light:
      "border-emerald-700/20 bg-emerald-50 text-emerald-800",
    dark:
      "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
    dot: "bg-emerald-500",
  },

  upcoming: {
    light:
      "border-amber-700/20 bg-amber-50 text-amber-800",
    dark:
      "border-brand-gold/25 bg-brand-gold/10 text-brand-gold",
    dot: "bg-amber-500",
  },

  closed: {
    light:
      "border-primary/15 bg-primary/5 text-secondary",
    dark:
      "border-white/15 bg-white/5 text-white/60",
    dot: "bg-neutral-400",
  },
};

export function ProjectStatus({
  status,
  dark = false,
}: ProjectStatusProps) {
  const styles = statusStyles[status];

  return (
    <span
      className={`inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-medium uppercase tracking-wider ${
        dark ? styles.dark : styles.light
      }`}
    >

      <span
        aria-hidden="true"
        className={`size-1.5 shrink-0 rounded-full ${styles.dot}`}
      />

      {projectStatusLabels[status]}

    </span>
  );
}
