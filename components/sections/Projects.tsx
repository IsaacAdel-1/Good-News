import { Section } from "@/components/ui/Section";
import { ProjectGallery } from "@/components/projects/ProjectGallery";

/**
 * Projects — the portfolio. Intro on the left with a short framing line,
 * then the filterable, imagery-first gallery with lightbox + before/after.
 */

export function Projects() {
  return (
    <Section tone="background" spacing="lg" id="projects">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-prose">
          <p className="eyebrow mb-4">Selected Work</p>
          <h2 className="text-h2 font-semibold text-primary">
            Spaces we&rsquo;ve finished, down to the detail.
          </h2>
        </div>
        <p className="max-w-sm font-sans text-body leading-relaxed text-neutral-600">
          A look at recent projects across homes and commercial spaces. Open any
          one to see it up close — and how it started.
        </p>
      </div>

      <div className="mt-12">
        <ProjectGallery />
      </div>
    </Section>
  );
}
