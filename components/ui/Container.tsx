import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Container — horizontal layout wrapper.
 * Centers content, caps width at the `container` token (1280px), and
 * applies responsive gutters. Use `size="prose"` for long-form reading
 * columns (capped at the comfortable 704px measure).
 */

export interface ContainerProps
  extends React.HTMLAttributes<HTMLDivElement> {
  size?: "default" | "prose" | "wide";
  as?: React.ElementType;
}

const sizes = {
  default: "max-w-container",
  prose: "max-w-prose",
  wide: "max-w-[96rem]",
};

export function Container({
  className,
  size = "default",
  as: Tag = "div",
  ...props
}: ContainerProps) {
  return (
    <Tag
      className={cn(
        "mx-auto w-full px-5 sm:px-8 lg:px-12",
        sizes[size],
        className
      )}
      {...props}
    />
  );
}
