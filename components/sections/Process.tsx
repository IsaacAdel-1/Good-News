import { Section } from "@/components/ui/Section";
import {
  ConsultIcon,
  DesignIcon,
  MaterialIcon,
  ExecutionIcon,
  HandoverIcon,
  type IconProps,
} from "@/components/icons/ProcessIcons";

/**
 * Process — "How We Work": a five-step journey that reinforces clarity and
 * trust. Horizontal stepper on desktop, vertical timeline on mobile.
 * Sits on the dark primary band for a confident, premium break in rhythm.
 */

type Step = {
  title: string;
  description: string;
  Icon: (props: IconProps) => JSX.Element;
};

const STEPS: Step[] = [
  {
    title: "Free Consultation & Site Visit",
    description:
      "We meet on site, understand your space and goals, and advise honestly — no obligation.",
    Icon: ConsultIcon,
  },
  {
    title: "Design & Quote",
    description:
      "A clear design direction and a detailed, itemised quote — no surprises, no hidden costs.",
    Icon: DesignIcon,
  },
  {
    title: "Material Selection",
    description:
      "We guide you through finishes and materials to match your taste, budget, and timeline.",
    Icon: MaterialIcon,
  },
  {
    title: "Execution",
    description:
      "Our own craftspeople deliver the work to schedule, with tidy sites and regular updates.",
    Icon: ExecutionIcon,
  },
  {
    title: "Handover & Warranty",
    description:
      "A thorough final walkthrough, a clean handover, and a workmanship warranty you can rely on.",
    Icon: HandoverIcon,
  },
];

const stepNumber = (i: number) => String(i + 1).padStart(2, "0");

export function Process() {
  return (
    <Section tone="primary" spacing="lg" id="process">
      {/* Intro */}
      <div className="max-w-prose">
        <p className="eyebrow mb-4">How We Work</p>
        <h2 className="text-h2 font-semibold text-neutral-50">
          A clear path from first visit to final handover.
        </h2>
        <p className="mt-5 max-w-prose font-sans text-body-lg leading-relaxed text-neutral-300">
          Five simple steps, so you always know what happens next — and exactly
          what to expect from us.
        </p>
      </div>

      {/* Desktop: horizontal stepper */}
      <div className="relative mt-18 hidden lg:block">
        {/* Connector line, centered on the icon row (h-14 → center at 28px). */}
        <div className="absolute left-[10%] right-[10%] top-7 h-px bg-neutral-100/15" />
        <ol className="relative grid grid-cols-5 gap-6">
          {STEPS.map((step, i) => (
            <li key={step.title} className="flex flex-col items-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-neutral-100/20 bg-primary text-accent">
                <step.Icon className="h-6 w-6" />
              </div>
              <span className="mt-6 font-sans text-small font-semibold uppercase tracking-[0.18em] text-accent">
                Step {stepNumber(i)}
              </span>
              <h3 className="mt-2 font-serif text-h6 font-semibold text-neutral-50">
                {step.title}
              </h3>
              <p className="mt-2 font-sans text-small leading-relaxed text-neutral-300">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>

      {/* Mobile: vertical timeline */}
      <ol className="mt-12 lg:hidden">
        {STEPS.map((step, i) => {
          const last = i === STEPS.length - 1;
          return (
            <li key={step.title} className="flex gap-5">
              {/* Rail: icon + connector */}
              <div className="flex flex-col items-center">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-neutral-100/20 bg-primary text-accent">
                  <step.Icon className="h-6 w-6" />
                </div>
                {!last && <div className="my-2 w-px flex-1 bg-neutral-100/15" />}
              </div>
              {/* Content */}
              <div className={last ? "" : "pb-10"}>
                <span className="font-sans text-small font-semibold uppercase tracking-[0.18em] text-accent">
                  Step {stepNumber(i)}
                </span>
                <h3 className="mt-1 font-serif text-h5 font-semibold text-neutral-50">
                  {step.title}
                </h3>
                <p className="mt-2 font-sans text-body leading-relaxed text-neutral-300">
                  {step.description}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
