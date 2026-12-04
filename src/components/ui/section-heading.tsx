
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  dark = false,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "text-eyebrow mb-5",
            dark ? "text-border" : "text-accent-dark"
          )}
        >
          {eyebrow}
        </p>
      )}

      <h2 className="heading-section">{title}</h2>

      {description && (
        <p
          className={cn(
            "text-body mt-5",
            dark ? "text-white/75" : "text-secondary"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
