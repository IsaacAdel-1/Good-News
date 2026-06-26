import * as React from "react";
import { cn } from "@/lib/utils";
import { Container, type ContainerProps } from "./Container";

/**
 * Section — vertical rhythm wrapper for page bands.
 * Applies the editorial section padding and an optional surface tone.
 * By default it wraps children in a Container; pass `bleed` to opt out
 * (e.g. for full-bleed imagery) and manage width yourself.
 */

export interface SectionProps
  extends React.HTMLAttributes<HTMLElement> {
  /** Background tone for the band. */
  tone?: "background" | "surface" | "primary" | "secondary";
  /** Vertical padding rhythm. */
  spacing?: "sm" | "md" | "lg";
  /** Skip the inner Container (for full-bleed content). */
  bleed?: boolean;
  /** Container size when not bleeding. */
  container?: ContainerProps["size"];
}

const tones = {
  background: "bg-background text-primary",
  surface: "bg-surface text-primary",
  primary: "bg-primary text-neutral-100",
  secondary: "bg-secondary-50 text-primary",
};

const spacings = {
  sm: "py-16",
  md: "py-section",       // 112px
  lg: "py-30 lg:py-38",   // 120px → 152px
};

export function Section({
  className,
  tone = "background",
  spacing = "md",
  bleed = false,
  container = "default",
  children,
  ...props
}: SectionProps) {
  return (
    <section className={cn(tones[tone], spacings[spacing], className)} {...props}>
      {bleed ? children : <Container size={container}>{children}</Container>}
    </section>
  );
}
