import type { Metadata } from "next";
import {
  SITE_URL,
  BRAND_NAME,
  OG_IMAGES,
  LOCAL_GEO_META,
  buildBreadcrumbJsonLd,
  sanitizeJsonLd,
} from "@/lib/seo";

const galleryTitle = "Project & Studio Gallery — Siliguri Home Installations";
const galleryDescription =
  "Browse completed modular kitchens, showroom shutter finishes, sliding doors, WAW System Aluminium windows, Ambiiance uPVC windows, and custom home installations from Status Bath and Kitchen across Siliguri, North Bengal, and Sikkim.";

export const metadata: Metadata = {
  title: galleryTitle,
  description: galleryDescription,
  keywords: [
    "Modular Kitchen Gallery Siliguri & Sikkim",
    "Status Bath and Kitchen Projects",
    "Experience Studio Photos Sevoke Road",
    "Uttarayan Siliguri Home Installations",
    "WAW Aluminium Window Installations Sikkim",
    "North Bengal & Sikkim Modular Kitchen Photos",
  ],
  alternates: {
    canonical: "/gallery",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}/gallery`,
    siteName: BRAND_NAME,
    title: "Project & Studio Gallery | Status Bath and Kitchen Siliguri",
    description:
      "Real modular kitchens, shutter finishes, partitions, and Experience Studio photos from Siliguri, North Bengal & Sikkim.",
    images: [OG_IMAGES.gallery],
  },
  twitter: {
    card: "summary_large_image",
    title: "Project & Studio Gallery | Status Bath and Kitchen Siliguri",
    description:
      "Browse completed modular kitchens, showroom finishes, and custom home installations in Siliguri, North Bengal & Sikkim.",
    images: [OG_IMAGES.gallery.url],
  },
  robots: {
    index: true,
    follow: true,
  },
  other: LOCAL_GEO_META,
};

const jsonLdGallery = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${SITE_URL}/gallery#webpage`,
  url: `${SITE_URL}/gallery`,
  name: galleryTitle,
  description: galleryDescription,
  inLanguage: "en-IN",
  isPartOf: {
    "@id": `${SITE_URL}/#website`,
  },
  about: {
    "@id": `${SITE_URL}/#store`,
  },
};

const jsonLdBreadcrumb = buildBreadcrumbJsonLd([
  { name: "Home", item: SITE_URL },
  { name: "Project Gallery", item: `${SITE_URL}/gallery` },
]);

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: sanitizeJsonLd(jsonLdGallery) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: sanitizeJsonLd(jsonLdBreadcrumb) }}
      />
      {children}
    </>
  );
}
