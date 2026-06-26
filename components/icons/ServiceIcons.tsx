import * as React from "react";

/**
 * ServiceIcons — minimal 24×24 line icons (stroke=currentColor) for the
 * Services grid. Inline SVG keeps the bundle free of icon dependencies and
 * lets each icon inherit the design-token text color on hover.
 */

export type IconProps = React.SVGProps<SVGSVGElement>;

function Base({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

/** Full Apartment Finishing — building with units. */
export function ApartmentIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16" />
      <path d="M15 21V9h4a1 1 0 0 1 1 1v11" />
      <path d="M3 21h18" />
      <path d="M7.5 8h3M7.5 12h3M7.5 16h3" />
    </Base>
  );
}

/** Kitchens — cabinets + counter. */
export function KitchenIcon(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="4" y="3" width="16" height="7" rx="1" />
      <path d="M4 13h16v8H4z" />
      <path d="M12 3v7M8 6h.01M16 6h.01" />
      <path d="M9 13v8M15 13v8" />
    </Base>
  );
}

/** Bathrooms — bathtub. */
export function BathIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" />
      <path d="M5 12V6a2 2 0 0 1 2-2 2 2 0 0 1 2 2" />
      <path d="M9 6h2" />
      <path d="M7 19l-1 2M18 19l1 2" />
    </Base>
  );
}

/** Gypsum & Ceilings — ceiling with recessed lights/coves. */
export function CeilingIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M3 6h18" />
      <path d="M3 6l3 4h12l3-4" />
      <path d="M8 14v.01M12 14v.01M16 14v.01" />
      <path d="M8 18v.01M12 18v.01M16 18v.01" />
    </Base>
  );
}

/** Painting & Wall Finishes — roller. */
export function PaintIcon(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="3" y="4" width="13" height="5" rx="1" />
      <path d="M16 6h3a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-7a1 1 0 0 0-1 1v2" />
      <rect x="10" y="13" width="4" height="7" rx="1" />
    </Base>
  );
}

/** Flooring — laid planks in perspective. */
export function FlooringIcon(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="3" y="4" width="18" height="16" rx="1" />
      <path d="M3 9h18M3 14h18" />
      <path d="M9 4v5M15 9v5M9 14v6" />
    </Base>
  );
}
