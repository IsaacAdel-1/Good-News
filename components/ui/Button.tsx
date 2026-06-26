import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Button — primary interactive primitive.
 *
 * Variants:
 *   primary   → solid terracotta accent, for the main CTA on a view.
 *   secondary → outlined ink, for supporting actions.
 *   ghost     → no border/fill, for low-emphasis / inline actions.
 *
 * Sizes: sm | md | lg. Renders a native <button> and forwards refs/props.
 */

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const base =
  "inline-flex items-center justify-center gap-2 font-sans font-medium " +
  "rounded-md transition-colors duration-200 select-none " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 " +
  "focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-surface hover:bg-accent-600 active:bg-accent-700 shadow-soft",
  secondary:
    "border border-primary/25 text-primary bg-transparent hover:bg-primary/5 active:bg-primary/10",
  ghost:
    "text-primary bg-transparent hover:bg-primary/5 active:bg-primary/10",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-small",
  md: "h-11 px-6 text-body",
  lg: "h-14 px-8 text-body-lg",
};

/**
 * buttonClasses — the Button's styling as a standalone helper, so the same
 * look can be applied to non-button elements (e.g. a Next <Link>).
 */
export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", type = "button", ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={buttonClasses({ variant, size, className })}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
