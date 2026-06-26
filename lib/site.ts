/**
 * Site-wide constants — single source of truth for navigation, services,
 * contact details, and social links. Shared by the Header, Footer, Contact
 * section, and CTA so everything stays consistent.
 *
 * TODO: replace the placeholder contact details with real ones before launch.
 */

export const SITE = {
  name: "Good News",
  tagline: "Interior Finishing & Contracting",
  description:
    "Premium interior finishing and contracting — crafted spaces, honest work, lasting results.",

  phoneDisplay: "+20 100 000 0000",
  phoneE164: "+201000000000", // tel: target
  whatsapp: "201000000000", // wa.me target (digits only, no +)
  email: "hello@goodnews.eg",
  address: "12 Road 9, Maadi, Cairo, Egypt",
  mapUrl: "https://maps.google.com/?q=Maadi+Cairo",

  hours: [
    { days: "Saturday – Thursday", time: "9:00 AM – 6:00 PM" },
    { days: "Friday", time: "Closed" },
  ],
} as const;

/** Primary navigation. On-page sections use anchors; pages use routes. */
export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/#projects" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/#contact" },
] as const;

/** Services shown in the footer (mirror of the Services section). */
export const SERVICE_LINKS = [
  { label: "Full Apartment Finishing", href: "/#services" },
  { label: "Kitchens", href: "/#services" },
  { label: "Bathrooms", href: "/#services" },
  { label: "Gypsum & Ceilings", href: "/#services" },
  { label: "Painting & Wall Finishes", href: "/#services" },
  { label: "Flooring", href: "/#services" },
] as const;

/** Project types offered in the contact form select. */
export const PROJECT_TYPES = [
  "Full Apartment Finishing",
  "Kitchen",
  "Bathroom",
  "Gypsum & Ceilings",
  "Painting & Wall Finishes",
  "Flooring",
  "Commercial Space",
  "Other",
] as const;

export type SocialName = "instagram" | "facebook" | "linkedin";

export const SOCIAL_LINKS: { name: SocialName; label: string; href: string }[] = [
  { name: "instagram", label: "Instagram", href: "#" },
  { name: "facebook", label: "Facebook", href: "#" },
  { name: "linkedin", label: "LinkedIn", href: "#" },
];
