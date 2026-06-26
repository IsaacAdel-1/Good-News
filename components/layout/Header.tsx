"use client";

import * as React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { buttonClasses } from "@/components/ui/Button";
import { NAV_LINKS } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Header — global site navigation.
 *
 * - Text logo (placeholder) on the left, nav center/right, CTA far right.
 * - Sticky: transparent over the paper canvas at the top, then fades in a
 *   surface background + soft shadow once the user scrolls (transition).
 * - Responsive: full nav on lg+, hamburger sheet below.
 */

export function Header() {
  const [scrolled, setScrolled] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);

  // Toggle the scrolled state past a small threshold.
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile sheet is open.
  React.useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Close the sheet on Escape.
  React.useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || menuOpen
          ? "bg-surface/90 shadow-soft backdrop-blur-md"
          : "bg-transparent"
      )}
    >
      <Container className="flex h-18 items-center justify-between gap-6">
        {/* Logo */}
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="font-serif text-h5 font-semibold tracking-tight text-primary"
          aria-label="Good News — home"
        >
          Good News
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-sans text-body text-primary/80 transition-colors hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <Link
          href="/#contact"
          className={cn("hidden lg:inline-flex", buttonClasses({ size: "sm" }))}
        >
          Get a Quote
        </Link>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="relative z-50 inline-flex h-11 w-11 items-center justify-center rounded-md text-primary transition-colors hover:bg-primary/5 lg:hidden"
        >
          <Hamburger open={menuOpen} />
        </button>
      </Container>

      {/* Mobile sheet */}
      <div
        id="mobile-menu"
        className={cn(
          "lg:hidden",
          "fixed inset-x-0 top-18 bottom-0 origin-top bg-surface transition-all duration-300",
          menuOpen
            ? "visible opacity-100"
            : "pointer-events-none invisible opacity-0"
        )}
      >
        <Container className="flex h-full flex-col">
          <nav
            className="flex flex-col gap-1 pt-8"
            aria-label="Mobile primary"
          >
            {NAV_LINKS.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={cn(
                  "border-b border-neutral-200/70 py-4 font-serif text-h4 text-primary transition-colors hover:text-accent",
                  i === NAV_LINKS.length - 1 && "border-b-0"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto pb-10 pt-8">
            <Link
              href="/#contact"
              onClick={() => setMenuOpen(false)}
              className={buttonClasses({ size: "lg", className: "w-full" })}
            >
              Get a Quote
            </Link>
          </div>
        </Container>
      </div>
    </header>
  );
}

/** Animated hamburger → close icon. */
function Hamburger({ open }: { open: boolean }) {
  return (
    <span className="relative block h-4 w-6" aria-hidden="true">
      <span
        className={cn(
          "absolute left-0 block h-0.5 w-6 bg-current transition-all duration-300",
          open ? "top-1.5 rotate-45" : "top-0"
        )}
      />
      <span
        className={cn(
          "absolute left-0 top-1.5 block h-0.5 w-6 bg-current transition-all duration-300",
          open && "opacity-0"
        )}
      />
      <span
        className={cn(
          "absolute left-0 block h-0.5 w-6 bg-current transition-all duration-300",
          open ? "top-1.5 -rotate-45" : "top-3"
        )}
      />
    </span>
  );
}
