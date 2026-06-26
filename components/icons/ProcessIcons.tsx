import * as React from "react";

/**
 * ProcessIcons — 24×24 line icons for the "How We Work" steps.
 * Same inline-SVG approach as ServiceIcons (no dependency, inherits color).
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

/** 1 — Free Consultation & Site Visit (conversation). */
export function ConsultIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M21 11.5a7.5 7.5 0 0 1-10.9 6.7L4 19l1-4.6A7.5 7.5 0 1 1 21 11.5Z" />
      <path d="M8.5 11h7M8.5 14h4" />
    </Base>
  );
}

/** 2 — Design & Quote (drafting / plan). */
export function DesignIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4 4h11l5 5v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z" />
      <path d="M14 4v5h5" />
      <path d="M8 13l3 3M11 13l-3 3" />
      <path d="M14 17h2" />
    </Base>
  );
}

/** 3 — Material Selection (swatches). */
export function MaterialIcon(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="3" y="3" width="8" height="8" rx="1" />
      <rect x="13" y="3" width="8" height="8" rx="1" />
      <rect x="3" y="13" width="8" height="8" rx="1" />
      <rect x="13" y="13" width="8" height="8" rx="1" />
    </Base>
  );
}

/** 4 — Execution (tools). */
export function ExecutionIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M14.5 5.5a3 3 0 0 0 4 4l-2.8 2.8 5 5a1.4 1.4 0 0 1-2 2l-5-5L11 17" />
      <path d="M9.5 8.5 4 3 3 4l5.5 5.5" />
      <path d="m6.5 11.5-3 3a1.4 1.4 0 0 0 2 2l3-3" />
    </Base>
  );
}

/** 5 — Handover & Warranty (shield check / key). */
export function HandoverIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M12 3l7 3v5c0 4.4-3 8.3-7 10-4-1.7-7-5.6-7-10V6l7-3Z" />
      <path d="m9 11.5 2 2 4-4" />
    </Base>
  );
}
