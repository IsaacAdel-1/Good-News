import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { buttonClasses } from "@/components/ui/Button";

/**
 * Hero — first impression for Good News.
 *
 * Editorial split: confident serif headline + CTAs on the left, a large
 * image frame on the right (real project photo drops in later). A thin
 * trust strip grounds it with proof points. Sits beneath the fixed header.
 */

const TRUST_STATS = [
  { value: "15+", label: "Years of craft" },
  { value: "200+", label: "Projects finished" },
  { value: "100%", label: "Client satisfaction" },
] as const;

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background pt-30 lg:pt-38">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Copy */}
          <div className="lg:col-span-5">
            <p className="eyebrow mb-5">Interior Finishing & Contracting</p>

            <h1 className="text-h1 font-semibold text-primary">
              Beautifully finished spaces,{" "}
              <span className="text-accent">built to last.</span>
            </h1>

            <p className="prose-measure mt-6 text-body-lg">
              Good News is a premium finishing studio — turning raw rooms into
              refined, livable homes with craftsmanship you can trust, down to
              the last detail.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/#contact"
                className={buttonClasses({ variant: "primary", size: "lg" })}
              >
                Get a Free Quote
              </Link>
              <Link
                href="/#projects"
                className={buttonClasses({ variant: "secondary", size: "lg" })}
              >
                View Our Work
              </Link>
            </div>
          </div>

          {/* Visual */}
          <div className="lg:col-span-7">
            <figure className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-neutral-200 shadow-lifted sm:aspect-[5/4] lg:aspect-[4/5]">
              <Image
                src="/images/hero.jpg"
                alt="A warmly finished interior by Good News"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
              {/* Readability overlay so the caption stays legible. */}
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-primary-900/45 via-primary-900/5 to-transparent"
              />

              {/* Caption chip — feels like a real project credit. */}
              <figcaption className="absolute bottom-5 left-5 flex items-center gap-3 rounded-md bg-surface/85 px-4 py-2.5 backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-accent" />
                <span className="font-sans text-small font-medium text-primary">
                  Riverside Residence — Full Finish
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Trust strip */}
        <div className="mt-18 border-t border-neutral-200 pt-8 lg:mt-26">
          <dl className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {TRUST_STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex items-baseline gap-4 sm:flex-col sm:items-start sm:gap-1"
              >
                <dt className="order-2 font-sans text-small uppercase tracking-[0.14em] text-neutral-500 sm:order-none">
                  {stat.label}
                </dt>
                <dd className="font-serif text-h3 font-semibold text-primary">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
