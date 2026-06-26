import { Section } from "@/components/ui/Section";
import {
  ApartmentIcon,
  KitchenIcon,
  BathIcon,
  CeilingIcon,
  PaintIcon,
  FlooringIcon,
  type IconProps,
} from "@/components/icons/ServiceIcons";

/**
 * Services — what Good News does, as an elegant card grid.
 * Section intro on the left-ish, then a 3-col grid (→ 2 → 1) with
 * line-icon cards and restrained, on-brand hover states.
 */

type Service = {
  title: string;
  description: string;
  Icon: (props: IconProps) => JSX.Element;
};

const SERVICES: Service[] = [
  {
    title: "Full Apartment Finishing",
    description:
      "Turnkey finishing from bare shell to move-in ready — managed end to end.",
    Icon: ApartmentIcon,
  },
  {
    title: "Kitchens",
    description:
      "Bespoke kitchens with precise cabinetry, durable surfaces, and clean lines.",
    Icon: KitchenIcon,
  },
  {
    title: "Bathrooms",
    description:
      "Tiling, fixtures, and waterproofing executed for comfort and longevity.",
    Icon: BathIcon,
  },
  {
    title: "Gypsum & Ceilings",
    description:
      "Sculpted ceilings, coves, and partitions that add depth and warmth.",
    Icon: CeilingIcon,
  },
  {
    title: "Painting & Wall Finishes",
    description:
      "Flawless paintwork and decorative finishes for a refined, lasting surface.",
    Icon: PaintIcon,
  },
  {
    title: "Flooring",
    description:
      "Parquet, tile, and stone laid level and true, built to be lived on.",
    Icon: FlooringIcon,
  },
];

export function Services() {
  return (
    <Section tone="surface" spacing="lg" id="services">
      {/* Intro */}
      <div className="max-w-prose">
        <p className="eyebrow mb-4">What We Do</p>
        <h2 className="text-h2 font-semibold text-primary">
          A complete finishing service, under one roof.
        </h2>
        <p className="prose-measure mt-5">
          From the first wall to the final coat, every trade is handled by our
          own craftspeople — so the result is seamless, and the standard never
          slips.
        </p>
      </div>

      {/* Grid */}
      <ul className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-neutral-200 bg-neutral-200 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map(({ title, description, Icon }) => (
          <li key={title} className="group bg-surface">
            <div className="flex h-full flex-col gap-5 p-8 transition-colors duration-300 group-hover:bg-background lg:p-10">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-accent-50 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-surface">
                <Icon className="h-6 w-6" />
              </span>

              <div>
                <h3 className="text-h5 font-semibold text-primary transition-colors duration-300 group-hover:text-accent">
                  {title}
                </h3>
                <p className="mt-2.5 font-sans text-body leading-relaxed text-neutral-600">
                  {description}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
