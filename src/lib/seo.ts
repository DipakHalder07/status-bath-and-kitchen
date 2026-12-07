import { siteBrand } from "@/data/statusData";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://statushome.in";

export const BRAND_NAME = siteBrand.name;
export const BRAND_LOGO_URL = `${SITE_URL}/images/status-kw-logo-dark.png`;
export const BRAND_LOGO_WIDTH = 720;
export const BRAND_LOGO_HEIGHT = 314;

export const LOCAL_GEO_META: Record<string, string> = {
  "geo.region": "IN-WB",
  "geo.placename": "Siliguri, West Bengal",
  "geo.position": "26.747951;88.4388578",
  ICBM: "26.747951, 88.4388578",
};

export const OG_IMAGES = {
  home: {
    url: "/images/hero-kitchen-couple.webp",
    width: 1920,
    height: 1086,
    alt: "Status Bath and Kitchen — Bespoke Modular Kitchens, Windows, Wardrobes & Railings in Siliguri",
    type: "image/webp",
  },
  studio: {
    url: "/images/site/experience-studio.webp",
    width: 1680,
    height: 1268,
    alt: "Status Bath and Kitchen Experience Studio — Sevoke Road, Siliguri",
    type: "image/webp",
  },
  gallery: {
    url: "/images/gallery/kitchen-03.webp",
    width: 1200,
    height: 800,
    alt: "Status Bath and Kitchen — Completed Projects & Showroom Gallery in Siliguri",
    type: "image/webp",
  },
  blog: {
    url: "/images/site/look-kitchen.jpg",
    width: 1680,
    height: 720,
    alt: "Status Bath and Kitchen — Architectural Design Guides & Home Ideas",
    type: "image/jpeg",
  },
} as const;

export const SERVICE_AREAS = [
  "Siliguri",
  "Uttarayan",
  "Sevoke Road",
  "Matigara",
  "Bagdogra",
  "Jalpaiguri",
  "Darjeeling",
  "Kurseong",
  "Kalimpong",
  "Cooch Behar",
  "Alipurduar",
  "Islampur",
  "North Bengal",
  "Sikkim",
  "Gangtok",
  "Namchi",
  "Pakyong",
];

/** Escapes `<` so embedded JSON-LD cannot prematurely close `<script>` tags. */
export function sanitizeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** Escapes XML special characters for fields Next.js sitemap serializer writes verbatim. */
export function escapeXmlText(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/** Parses human display dates like `12th May, 2026` into a valid `Date` (UTC midnight). */
export function parseDisplayDate(raw: string): Date | undefined {
  const cleaned = raw
    .replace(/(\d+)(st|nd|rd|th)\b/i, "$1")
    .replace(/,/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!cleaned) return undefined;
  const parsed = new Date(`${cleaned} UTC`);
  if (!Number.isNaN(parsed.getTime())) return parsed;
  const fallback = new Date(cleaned);
  return Number.isNaN(fallback.getTime()) ? undefined : fallback;
}

/** Converts display or ISO date strings into an ISO-8601 date-time string if valid. */
export function toIsoDate(raw: string): string | undefined {
  return parseDisplayDate(raw)?.toISOString();
}

/** Converts an ISO-8601 duration (e.g. `PT1M4S`) to whole seconds for video sitemaps. */
export function isoDurationToSeconds(iso: string): number | undefined {
  const match = /^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/i.exec(iso.trim());
  if (!match) return undefined;
  const hours = Number(match[1] || 0);
  const minutes = Number(match[2] || 0);
  const seconds = Number(match[3] || 0);
  const total = hours * 3600 + minutes * 60 + seconds;
  return total > 0 ? total : undefined;
}

export function buildRootJsonLd() {
  const sameAs = [
    siteBrand.googleMapsUrl,
    siteBrand.social.instagram,
    siteBrand.social.facebook,
    siteBrand.social.youtube,
    siteBrand.social.linkedin,
    siteBrand.social.pinterest,
  ].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HomeGoodsStore",
        "@id": `${SITE_URL}/#store`,
        name: siteBrand.name,
        alternateName: ["Status", "Status Kitchen & Windows Siliguri"],
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: BRAND_LOGO_URL,
          width: BRAND_LOGO_WIDTH,
          height: BRAND_LOGO_HEIGHT,
        },
        image: [
          `${SITE_URL}${OG_IMAGES.home.url}`,
          `${SITE_URL}${OG_IMAGES.studio.url}`,
          `${SITE_URL}${OG_IMAGES.gallery.url}`,
        ],
        description:
          "Status Bath and Kitchen is an integrated showroom studio in Siliguri for modular kitchens, WAW System Aluminium windows, Ambiiance uPVC windows, custom wardrobes, architectural doors, toughened glass railings, built-in kitchen appliances, and Meshworkz insect blinds across Siliguri, North Bengal & Sikkim.",
        telephone: siteBrand.phone,
        email: siteBrand.email,
        priceRange: "$$",
        hasMap: siteBrand.googleMapsUrl,
        sameAs,
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "3rd Floor, Satyam Plaza, Sevoke Road (2.5 Mile), near Bhaktinagar Police Station, beside Sagar Family Restaurant, Ward 42, Don Bosco Colony",
          addressLocality: "Siliguri",
          addressRegion: "West Bengal",
          postalCode: "734001",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 26.747951,
          longitude: 88.4388578,
        },
        areaServed: SERVICE_AREAS.map((area) => ({
          "@type": "Place",
          name: area,
        })),
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "10:00",
            closes: "20:00",
          },
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: siteBrand.phone,
            email: siteBrand.email,
            contactType: "customer service",
            areaServed: "IN",
            availableLanguage: ["English", "Hindi", "Bengali"],
          },
          {
            "@type": "ContactPoint",
            telephone: siteBrand.secondaryPhone,
            email: siteBrand.email,
            contactType: "sales",
            areaServed: "IN",
            availableLanguage: ["English", "Hindi", "Bengali"],
          },
        ],
        knowsAbout: [
          "Modular Kitchens",
          "WAW System Aluminium Windows",
          "Ambiiance uPVC Windows",
          "Custom Wardrobes",
          "Architectural Doors",
          "Toughened Glass Railings",
          "Built-in Kitchen Appliances",
          "Meshworkz Insect Blinds",
          "Greenply BWP Marine Core",
          "Hafele Kitchen Hardware",
          "Bosch and Siemens Built-in Appliances",
          "Remson Glass Railings",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Status Bath and Kitchen Solutions",
          itemListElement: [
            { "@type": "OfferCatalog", name: "Modular Kitchens" },
            { "@type": "OfferCatalog", name: "WAW System Aluminium Windows" },
            { "@type": "OfferCatalog", name: "Ambiiance uPVC Windows" },
            { "@type": "OfferCatalog", name: "Wardrobes" },
            { "@type": "OfferCatalog", name: "Doors" },
            { "@type": "OfferCatalog", name: "Glass Railings" },
            { "@type": "OfferCatalog", name: "Kitchen Appliances" },
            { "@type": "OfferCatalog", name: "Meshworkz Insect Blinds" },
          ],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: siteBrand.name,
        description:
          "Modular kitchens, WAW System Aluminium & Ambiiance uPVC windows, wardrobes, doors, glass railings, built-in appliances, and Meshworkz insect blinds serving Siliguri, North Bengal & Sikkim.",
        publisher: {
          "@id": `${SITE_URL}/#store`,
        },
        inLanguage: "en-IN",
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; item: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((entry, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: entry.name,
      item: entry.item,
    })),
  };
}

export function buildFaqJsonLd(
  faqs: Array<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
