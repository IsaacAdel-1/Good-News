/**
 * Project portfolio data.
 *
 * `tone` seeds the placeholder gradient so each card looks distinct until
 * real photography is dropped in. When swapping to real images, add
 * `image` / `beforeImage` fields and render them with next/image (which
 * lazy-loads by default) inside ProjectImage.
 */

export const PROJECT_CATEGORIES = [
  "Apartments",
  "Kitchens",
  "Bathrooms",
  "Commercial",
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

/** Filter options shown in the UI (All + each category). */
export const PROJECT_FILTERS = ["All", ...PROJECT_CATEGORIES] as const;
export type ProjectFilter = (typeof PROJECT_FILTERS)[number];

export type Project = {
  id: string;
  name: string;
  category: ProjectCategory;
  location: string;
  description: string;
  tone: number; // gradient seed (fallback if an image is missing)
  image: string; // finished ("after") photo
  before: string; // raw / unfinished ("before") photo for the comparison slider
};

export const PROJECTS: Project[] = [
  {
    id: "riverside-residence",
    image: "/images/project-riverside.jpg",
    before: "/images/before-1.jpg",
    name: "Riverside Residence",
    category: "Apartments",
    location: "Maadi, Cairo",
    description:
      "A full shell-to-finish transformation of a riverside apartment — warm oak flooring, hand-finished walls, and bespoke joinery throughout.",
    tone: 0,
  },
  {
    id: "walnut-kitchen",
    image: "/images/project-walnut-kitchen.jpg",
    before: "/images/before-2.jpg",
    name: "Walnut & Brass Kitchen",
    category: "Kitchens",
    location: "Zamalek, Cairo",
    description:
      "A handleless walnut kitchen with brass detailing and a honed stone island, built for a keen home cook.",
    tone: 1,
  },
  {
    id: "spa-bathroom",
    image: "/images/project-spa-bathroom.jpg",
    before: "/images/before-1.jpg",
    name: "Spa Master Bath",
    category: "Bathrooms",
    location: "New Cairo",
    description:
      "A calm, hotel-grade master bathroom — large-format stone, a walk-in rain shower, and concealed warm lighting.",
    tone: 2,
  },
  {
    id: "lakeview-apartment",
    image: "/images/project-lakeview.jpg",
    before: "/images/before-2.jpg",
    name: "Lakeview Apartment",
    category: "Apartments",
    location: "Sheikh Zayed",
    description:
      "Open-plan living finished with gypsum coves, integrated lighting, and a muted, tactile material palette.",
    tone: 3,
  },
  {
    id: "atelier-office",
    image: "/images/project-atelier-office.jpg",
    before: "/images/before-1.jpg",
    name: "Atelier Office",
    category: "Commercial",
    location: "Downtown, Cairo",
    description:
      "A creative studio fit-out balancing raw architectural character with refined, durable finishes.",
    tone: 4,
  },
  {
    id: "marble-guest-bath",
    image: "/images/project-marble-bath.jpg",
    before: "/images/before-2.jpg",
    name: "Marble Guest Bath",
    category: "Bathrooms",
    location: "Maadi, Cairo",
    description:
      "A compact guest bathroom turned jewel box with book-matched marble and slim brass fixtures.",
    tone: 5,
  },
  {
    id: "galley-kitchen",
    image: "/images/project-galley-kitchen.jpg",
    before: "/images/before-1.jpg",
    name: "Minimal Galley Kitchen",
    category: "Kitchens",
    location: "New Cairo",
    description:
      "A bright, minimal galley kitchen in matte clay tones with seamless integrated appliances.",
    tone: 2,
  },
  {
    id: "boutique-retail",
    image: "/images/project-boutique-retail.jpg",
    before: "/images/before-2.jpg",
    name: "Boutique Retail Space",
    category: "Commercial",
    location: "Zamalek, Cairo",
    description:
      "A flagship retail interior — warm plaster walls, oak display joinery, and gallery-grade lighting.",
    tone: 1,
  },
  {
    id: "garden-duplex",
    image: "/images/project-garden-duplex.jpg",
    before: "/images/before-1.jpg",
    name: "Garden Duplex",
    category: "Apartments",
    location: "Sheikh Zayed",
    description:
      "A two-floor family home finished end to end, connecting interior warmth with the garden beyond.",
    tone: 0,
  },
];
