import Link from "next/link";
import { Container } from "@/components/ui/Container";
import {
  SITE,
  NAV_LINKS,
  SERVICE_LINKS,
  SOCIAL_LINKS,
  type SocialName,
} from "@/lib/site";

/**
 * Footer — tasteful, uncluttered close to the page. Brand + tagline and
 * socials on the left; quick links, services, and contact in columns; a
 * slim copyright bar beneath. Dark primary band to bookend the page.
 */

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary-900 text-neutral-300">
      <Container className="py-18 lg:py-22">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div className="max-w-xs">
            <Link
              href="/"
              className="font-serif text-h5 font-semibold tracking-tight text-neutral-50"
            >
              {SITE.name}
            </Link>
            <p className="mt-4 font-sans text-body leading-relaxed text-neutral-400">
              {SITE.description}
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  aria-label={s.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-neutral-100/15 text-neutral-300 outline-none ring-accent transition-colors hover:border-accent hover:text-accent focus-visible:ring-2"
                >
                  <SocialIcon name={s.name} />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <FooterCol title="Explore">
            {NAV_LINKS.map((link) => (
              <FooterLink key={link.label} href={link.href}>
                {link.label}
              </FooterLink>
            ))}
          </FooterCol>

          {/* Services */}
          <FooterCol title="Services">
            {SERVICE_LINKS.map((link) => (
              <FooterLink key={link.label} href={link.href}>
                {link.label}
              </FooterLink>
            ))}
          </FooterCol>

          {/* Contact */}
          <FooterCol title="Contact">
            <li>
              <a href={`tel:${SITE.phoneE164}`} className="footer-anchor">
                {SITE.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="footer-anchor">
                {SITE.email}
              </a>
            </li>
            <li className="font-sans text-body leading-relaxed text-neutral-400">
              {SITE.address}
            </li>
          </FooterCol>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-neutral-100/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-sans text-small text-neutral-500">
            © {year} {SITE.name}. All rights reserved.
          </p>
          <p className="font-sans text-small text-neutral-500">
            {SITE.tagline}
          </p>
        </div>
      </Container>
    </footer>
  );
}

function FooterCol({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="font-sans text-small font-semibold uppercase tracking-[0.16em] text-neutral-500">
        {title}
      </h3>
      <ul className="mt-5 flex flex-col gap-3">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <li>
      <Link href={href} className="footer-anchor">
        {children}
      </Link>
    </li>
  );
}

function SocialIcon({ name }: { name: SocialName }) {
  const common = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    "aria-hidden": true,
  } as const;

  if (name === "instagram") {
    return (
      <svg {...common} fill="none" stroke="currentColor" strokeWidth={1.6}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (name === "facebook") {
    return (
      <svg {...common} fill="currentColor">
        <path d="M14 9h2.5l.5-3H14V4.5c0-.9.3-1.5 1.6-1.5H17V.3C16.7.2 15.8 0 14.7 0 12.4 0 11 1.4 11 3.9V6H8.5v3H11v9h3V9Z" />
      </svg>
    );
  }
  // linkedin
  return (
    <svg {...common} fill="currentColor">
      <path d="M4.98 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM3 8.5h4V21H3V8.5Zm6 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.5 8.15 21 10.3 21 13v8h-4v-7c0-1.7-.03-3.9-2.37-3.9-2.37 0-2.73 1.85-2.73 3.77V21H9V8.5Z" />
    </svg>
  );
}
