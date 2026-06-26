"use client";

import * as React from "react";
import { ProjectImage } from "./ProjectImage";
import { BeforeAfterSlider } from "./BeforeAfterSlider";
import type { Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

/**
 * ProjectModal — lightbox for a single project.
 * - Large media with a "Finished / Before & After" toggle (the latter
 *   reveals the comparison slider).
 * - Prev / next to move through the currently filtered list.
 * - Backdrop click, Escape, and a close button all dismiss. Body scroll is
 *   locked and focus is moved into the dialog while open.
 */

type View = "finished" | "compare";

export function ProjectModal({
  project,
  onClose,
  onPrev,
  onNext,
}: {
  project: Project;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const [view, setView] = React.useState<View>("finished");
  const closeRef = React.useRef<HTMLButtonElement>(null);

  // Reset to the finished view whenever the project changes.
  React.useEffect(() => setView("finished"), [project.id]);

  // Scroll lock + focus + keyboard nav.
  React.useEffect(() => {
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, onPrev, onNext]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name} project details`}
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 animate-fade-in bg-primary-900/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div className="relative z-10 grid max-h-[92vh] w-full max-w-5xl animate-scale-in grid-rows-[auto] overflow-hidden rounded-2xl bg-surface shadow-lifted lg:grid-cols-[1.45fr_1fr]">
        {/* Media */}
        <div className="relative bg-neutral-100 p-4 sm:p-6">
          {view === "finished" ? (
            <div className="relative aspect-[3/2] w-full overflow-hidden rounded-lg bg-neutral-200">
              <ProjectImage
                tone={project.tone}
                src={project.image}
                alt={`${project.name} — finished`}
                sizes="(max-width: 1024px) 92vw, 55vw"
              />
            </div>
          ) : (
            <BeforeAfterSlider
              tone={project.tone}
              before={project.before}
              after={project.image}
              name={project.name}
            />
          )}

          {/* View toggle */}
          <div className="mt-4 inline-flex rounded-md border border-neutral-200 bg-background p-1">
            <ToggleButton active={view === "finished"} onClick={() => setView("finished")}>
              Finished
            </ToggleButton>
            <ToggleButton active={view === "compare"} onClick={() => setView("compare")}>
              Before &amp; After
            </ToggleButton>
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col p-6 sm:p-8">
          <p className="eyebrow mb-3">{project.category}</p>
          <h2 className="font-serif text-h3 font-semibold text-primary">
            {project.name}
          </h2>
          <p className="mt-2 flex items-center gap-2 font-sans text-body text-neutral-500">
            <PinIcon />
            {project.location}
          </p>
          <p className="mt-5 font-sans text-body leading-relaxed text-neutral-700">
            {project.description}
          </p>

          {/* Prev / next */}
          <div className="mt-auto flex items-center gap-3 pt-8">
            <NavButton label="Previous project" onClick={onPrev} dir="prev" />
            <NavButton label="Next project" onClick={onNext} dir="next" />
          </div>
        </div>

        {/* Close */}
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-surface/90 text-primary shadow-soft outline-none ring-accent backdrop-blur-sm transition-colors hover:bg-surface focus-visible:ring-2"
        >
          <CloseIcon />
        </button>
      </div>
    </div>
  );
}

function ToggleButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded px-4 py-1.5 font-sans text-small font-medium transition-colors",
        active
          ? "bg-primary text-neutral-100"
          : "text-neutral-600 hover:text-primary"
      )}
    >
      {children}
    </button>
  );
}

function NavButton({
  label,
  onClick,
  dir,
}: {
  label: string;
  onClick: () => void;
  dir: "prev" | "next";
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="flex h-11 w-11 items-center justify-center rounded-md border border-neutral-200 text-primary outline-none ring-accent transition-colors hover:border-accent hover:text-accent focus-visible:ring-2"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className={dir === "next" ? "rotate-180" : ""}
      >
        <path d="M15 18l-6-6 6-6" />
      </svg>
    </button>
  );
}

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" aria-hidden="true">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}
