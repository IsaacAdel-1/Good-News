import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { buttonClasses } from "@/components/ui/Button";
import { SITE } from "@/lib/site";

/**
 * CTA — final full-width call to action. Confident dark band with a warm
 * accent glow, a primary "Get a Free Quote" button, and a WhatsApp option.
 */
export function CTA() {
  return (
    <section
      id="contact-cta"
      className="relative overflow-hidden bg-primary-900 py-26 lg:py-30"
    >
      {/* Warm accent glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-1/2 left-1/2 h-[120%] w-[80%] -translate-x-1/2 rounded-full bg-accent/15 blur-3xl"
      />
      {/* Faint architectural line texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05] [background-image:repeating-linear-gradient(135deg,theme(colors.neutral.50)_0,theme(colors.neutral.50)_1px,transparent_1px,transparent_26px)]"
      />

      <Container className="relative text-center">
        <p className="eyebrow mb-5">Let&rsquo;s Build Something</p>
        <h2 className="mx-auto max-w-3xl text-h1 font-semibold text-neutral-50">
          Ready to transform your space?
        </h2>
        <p className="mx-auto mt-6 max-w-xl font-sans text-body-lg leading-relaxed text-neutral-300">
          Tell us about your project and get a clear, no-obligation quote. We
          usually reply the same day.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/#contact"
            className={buttonClasses({ variant: "primary", size: "lg" })}
          >
            Get a Free Quote
          </Link>

          <a
            href={`https://wa.me/${SITE.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-14 items-center justify-center gap-2.5 rounded-md border border-neutral-100/30 px-8 font-sans text-body-lg font-medium text-neutral-50 outline-none ring-accent transition-colors hover:border-neutral-100/60 hover:bg-neutral-50/5 focus-visible:ring-2"
          >
            <WhatsAppIcon />
            Chat on WhatsApp
          </a>
        </div>

        <p className="mt-8 font-sans text-body text-neutral-400">
          Or call us at{" "}
          <a
            href={`tel:${SITE.phoneE164}`}
            className="font-medium text-neutral-100 underline-offset-4 transition-colors hover:text-accent hover:underline"
          >
            {SITE.phoneDisplay}
          </a>
        </p>
      </Container>
    </section>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 1.67c2.2 0 4.27.86 5.83 2.42a8.2 8.2 0 0 1 2.42 5.82c0 4.54-3.7 8.24-8.25 8.24a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24Zm-4.6 4.43c-.22 0-.57.08-.87.4-.3.33-1.14 1.12-1.14 2.73 0 1.61 1.17 3.16 1.33 3.38.16.22 2.3 3.51 5.58 4.79 2.72 1.07 3.28.86 3.87.8.59-.05 1.9-.78 2.17-1.53.27-.75.27-1.39.19-1.53-.08-.13-.3-.21-.62-.37-.32-.16-1.9-.94-2.19-1.04-.3-.11-.51-.16-.73.16-.21.32-.83 1.04-1.02 1.26-.19.21-.37.24-.69.08-.32-.16-1.36-.5-2.59-1.6-.96-.85-1.6-1.91-1.79-2.23-.19-.32-.02-.49.14-.65.15-.14.32-.37.48-.56.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.74-1-2.38-.26-.62-.53-.54-.73-.55-.19-.01-.4-.01-.62-.01Z" />
    </svg>
  );
}
