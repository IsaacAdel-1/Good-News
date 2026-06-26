import { Section } from "@/components/ui/Section";

/**
 * Testimonials — three client quotes in a clean, credible grid.
 * Big quotation mark, star rating, quote, then attribution with initials
 * avatar. Premium and restrained, consistent with the editorial direction.
 */

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  rating: number;
};

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "They finished our apartment end to end and made it effortless. Every detail was considered, the site was always tidy, and they hit the timeline they promised.",
    name: "Reem & Karim",
    role: "Apartment Owners · Maadi",
    rating: 5,
  },
  {
    quote:
      "Good News delivered our restaurant fit-out under real time pressure without cutting a single corner. The finish quality genuinely raised our brand.",
    name: "Mostafa Hassan",
    role: "Restaurant Owner · Zamalek",
    rating: 5,
  },
  {
    quote:
      "From the first site visit to handover, the quote was clear and nothing changed on us. Our kitchen and bathrooms look better than we imagined.",
    name: "Nadia Sobhy",
    role: "Homeowner · Sheikh Zayed",
    rating: 5,
  },
];

const initials = (name: string) =>
  name
    .replace(/&.*/, "") // drop anything after an ampersand
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

export function Testimonials() {
  return (
    <Section tone="surface" spacing="lg" id="testimonials">
      <div className="max-w-prose">
        <p className="eyebrow mb-4">What Clients Say</p>
        <h2 className="text-h2 font-semibold text-primary">
          Trusted in homes and businesses alike.
        </h2>
      </div>

      <ul className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
        {TESTIMONIALS.map((t) => (
          <li
            key={t.name}
            className="flex flex-col rounded-xl border border-neutral-200 bg-background p-8 shadow-soft"
          >
            {/* Decorative quote mark */}
            <span
              aria-hidden
              className="font-serif text-[3.5rem] leading-[0.6] text-accent/30"
            >
              &ldquo;
            </span>

            <StarRating rating={t.rating} />

            <blockquote className="mt-4 flex-1 font-serif text-h6 font-normal leading-relaxed text-primary">
              {t.quote}
            </blockquote>

            <figcaption className="mt-7 flex items-center gap-4 border-t border-neutral-200 pt-6">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent-50 font-serif text-body font-semibold text-accent">
                {initials(t.name)}
              </span>
              <span className="flex flex-col">
                <span className="font-sans text-body font-semibold text-primary">
                  {t.name}
                </span>
                <span className="font-sans text-small text-neutral-500">
                  {t.role}
                </span>
              </span>
            </figcaption>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div
      className="flex gap-1 text-accent"
      role="img"
      aria-label={`Rated ${rating} out of 5`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <StarIcon key={i} filled={i < rating} />
      ))}
    </div>
  );
}

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 9.3l6.5-.9L12 2.5Z" />
    </svg>
  );
}
