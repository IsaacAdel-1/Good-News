import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * ProjectImage — renders a real (lazy-loaded) project photo when `src` is
 * given, otherwise falls back to a tasteful warm gradient placeholder.
 *
 * `variant="before"` (no src) renders a cooler "unfinished" tone so the
 * comparison slider still reads if a before photo is ever missing.
 */

const AFTER_GRADIENTS = [
  "from-secondary-200 via-neutral-200 to-accent-100",
  "from-accent-100 via-neutral-200 to-secondary-200",
  "from-neutral-200 via-secondary-100 to-neutral-300",
  "from-secondary-100 via-accent-50 to-neutral-200",
  "from-neutral-300 via-secondary-200 to-secondary-100",
  "from-accent-50 via-neutral-200 to-secondary-200",
];

export type ProjectImageProps = {
  tone: number;
  variant?: "before" | "after";
  src?: string;
  alt?: string;
  /** Responsive sizes hint for next/image. */
  sizes?: string;
  /** Eager-load (e.g. above-the-fold). Defaults to lazy. */
  priority?: boolean;
  className?: string;
};

export function ProjectImage({
  tone,
  variant = "after",
  src,
  alt = "",
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  priority,
  className,
}: ProjectImageProps) {
  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn("object-cover", className)}
      />
    );
  }

  // --- Gradient fallback (no photo provided) ---------------------------
  const gradient =
    variant === "before"
      ? "from-neutral-400 via-neutral-300 to-neutral-400"
      : AFTER_GRADIENTS[tone % AFTER_GRADIENTS.length];

  return (
    <div className={cn("absolute inset-0", className)} aria-hidden="true">
      <div className={cn("absolute inset-0 bg-gradient-to-br", gradient)} />
      <div className="absolute inset-0 opacity-[0.06] [background-image:repeating-linear-gradient(135deg,theme(colors.primary.900)_0,theme(colors.primary.900)_1px,transparent_1px,transparent_24px)]" />
      {variant === "before" && (
        <div className="absolute inset-0 bg-primary-900/10" />
      )}
    </div>
  );
}
