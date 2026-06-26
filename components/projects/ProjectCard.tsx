import { ProjectImage } from "./ProjectImage";
import type { Project } from "@/lib/projects";

/**
 * ProjectCard — a single portfolio tile. Imagery-first: large media area
 * with category tag, then name + location. The whole card is a button that
 * opens the lightbox. Hover gently zooms the image and lifts the card.
 */

export function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`View ${project.name} — ${project.category}, ${project.location}`}
      className="group block w-full text-left outline-none"
    >
      <figure className="relative aspect-[4/3] overflow-hidden rounded-xl bg-neutral-200 shadow-soft transition-shadow duration-300 group-hover:shadow-lifted group-focus-visible:ring-2 group-focus-visible:ring-accent group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-background">
        <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.04]">
          <ProjectImage
            tone={project.tone}
            src={project.image}
            alt={`${project.name} — ${project.category} in ${project.location}`}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>

        {/* Bottom scrim for legibility of any overlaid UI. */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary-900/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {/* Category tag */}
        <span className="absolute left-4 top-4 rounded-sm bg-surface/85 px-3 py-1 font-sans text-small font-medium text-primary backdrop-blur-sm">
          {project.category}
        </span>

        {/* View hint on hover */}
        <span className="absolute bottom-4 right-4 translate-y-2 rounded-md bg-surface px-3.5 py-1.5 font-sans text-small font-medium text-primary opacity-0 shadow-soft transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          View project
        </span>
      </figure>

      <figcaption className="mt-4">
        <h3 className="font-serif text-h5 font-semibold text-primary transition-colors duration-200 group-hover:text-accent">
          {project.name}
        </h3>
        <p className="mt-1 font-sans text-body text-neutral-500">
          {project.location}
        </p>
      </figcaption>
    </button>
  );
}
