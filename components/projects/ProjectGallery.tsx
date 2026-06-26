"use client";

import * as React from "react";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";
import {
  PROJECTS,
  PROJECT_FILTERS,
  type ProjectFilter,
} from "@/lib/projects";
import { cn } from "@/lib/utils";

/**
 * ProjectGallery — filterable, imagery-first portfolio grid with a lightbox.
 * Holds the active filter and the open project. The modal navigates within
 * the *filtered* list so prev/next stay consistent with what's shown.
 */

export function ProjectGallery() {
  const [filter, setFilter] = React.useState<ProjectFilter>("All");
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);

  const filtered = React.useMemo(
    () =>
      filter === "All"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === filter),
    [filter]
  );

  // Changing the filter closes any open project to avoid index drift.
  const changeFilter = (f: ProjectFilter) => {
    setActiveIndex(null);
    setFilter(f);
  };

  const active = activeIndex === null ? null : filtered[activeIndex];
  const go = (delta: number) =>
    setActiveIndex((i) =>
      i === null ? i : (i + delta + filtered.length) % filtered.length
    );

  return (
    <>
      {/* Filters */}
      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label="Filter projects by category"
      >
        {PROJECT_FILTERS.map((f) => {
          const selected = filter === f;
          return (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => changeFilter(f)}
              className={cn(
                "rounded-md px-4 py-2 font-sans text-body font-medium outline-none ring-accent transition-colors focus-visible:ring-2",
                selected
                  ? "bg-primary text-neutral-100"
                  : "bg-surface text-neutral-600 hover:bg-background hover:text-primary"
              )}
            >
              {f}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project, i) => (
          <div
            // key includes filter so cards re-mount and replay the entrance
            // animation when the filter changes.
            key={`${filter}-${project.id}`}
            className="animate-fade-up"
            style={{ animationDelay: `${Math.min(i, 6) * 60}ms` }}
          >
            <ProjectCard project={project} onOpen={() => setActiveIndex(i)} />
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {active && (
        <ProjectModal
          project={active}
          onClose={() => setActiveIndex(null)}
          onPrev={() => go(-1)}
          onNext={() => go(1)}
        />
      )}
    </>
  );
}
