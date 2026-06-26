"use client";

import * as React from "react";
import { ProjectImage } from "./ProjectImage";

/**
 * BeforeAfterSlider — drag the divider to wipe between the "before" and
 * "after" images. Supports mouse, touch (pointer events), and keyboard
 * (arrow keys on the focused handle). The left side reveals "before".
 */

export function BeforeAfterSlider({
  tone,
  before,
  after,
  name,
}: {
  tone: number;
  before?: string;
  after?: string;
  name?: string;
}) {
  const [pos, setPos] = React.useState(50);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const dragging = React.useRef(false);

  const setFromClientX = React.useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, pct)));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    setFromClientX(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    setFromClientX(e.clientX);
  };
  const onPointerUp = () => {
    dragging.current = false;
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 4));
    if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 4));
    if (e.key === "Home") setPos(0);
    if (e.key === "End") setPos(100);
  };

  return (
    <div
      ref={containerRef}
      className="relative aspect-[3/2] w-full touch-none select-none overflow-hidden rounded-lg bg-neutral-200"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      {/* After (full, underneath) */}
      <ProjectImage
        tone={tone}
        variant="after"
        src={after}
        alt={name ? `${name} — finished` : ""}
        sizes="(max-width: 1024px) 92vw, 55vw"
      />
      <Label className="right-4" text="After" />

      {/* Before (clipped to the left of the divider) */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <ProjectImage
          tone={tone}
          variant="before"
          src={before}
          alt={name ? `${name} — before` : ""}
          sizes="(max-width: 1024px) 92vw, 55vw"
        />
        <Label className="left-4" text="Before" />
      </div>

      {/* Divider + handle */}
      <div
        className="absolute inset-y-0 z-10 w-px -translate-x-1/2 bg-surface/90"
        style={{ left: `${pos}%` }}
      >
        <button
          type="button"
          role="slider"
          aria-label="Compare before and after"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          onKeyDown={onKeyDown}
          className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full bg-surface text-primary shadow-lifted outline-none ring-accent transition-transform focus-visible:ring-2 active:scale-95"
        >
          <ChevronsIcon />
        </button>
      </div>
    </div>
  );
}

function Label({ text, className }: { text: string; className?: string }) {
  return (
    <span
      className={`absolute top-4 z-10 rounded-sm bg-primary-900/55 px-2.5 py-1 font-sans text-small font-medium uppercase tracking-[0.12em] text-neutral-100 backdrop-blur-sm ${className ?? ""}`}
    >
      {text}
    </span>
  );
}

function ChevronsIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M11 7l-4 5 4 5" />
      <path d="M13 7l4 5-4 5" />
    </svg>
  );
}
