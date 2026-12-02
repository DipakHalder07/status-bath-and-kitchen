import type { Metadata } from "next";
import {
  SITE_URL,
  BRAND_NAME,
  OG_IMAGES,
  LOCAL_GEO_META,
  buildBreadcrumbJsonLd,
  sanitizeJsonLd,
} from "@/lib/seo";

const aboutTitle =
  "About Us — Siliguri's Trusted Kitchen, Window & Wardrobe Studio";
const aboutDescription =
  "For over 20 years, Status Bath and Kitchen on Sevoke Road, Siliguri has designed and installed custom modular kitchens, wardrobes, WAW System Aluminium & Ambiiance uPVC windows, architectural doors, glass railings, and Meshworkz insect blinds across Siliguri and North Bengal.";

export const metadata: Metadata = {
  title: aboutTitle,
  description: aboutDescription,
  keywords: [
    "About Status Bath and Kitchen",
    "Status Bath and Kitchen Siliguri",
    "Sevoke Road Interior Showroom",
    "Modular Kitchen Studio North Bengal",
    "WAW System Aluminium Windows Siliguri",
    "Ambiiance uPVC Windows North Bengal",
    "Greenply Modular Kitchens Siliguri",
    "Hafele Bosch Siemens Studio Siliguri",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}/about`,
    siteName: BRAND_NAME,
    title: "About Status Bath and Kitchen | Siliguri & North Bengal",
    description:
      "Over 20 years and 500+ homes completed across Siliguri & North Bengal by one dedicated design-to-installation team.",
    images: [OG_IMAGES.studio],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Status Bath and Kitchen | Siliguri Experience Studio",
    description:
      "One in-house team for modular kitchens, wardrobes, WAW System Aluminium windows, Ambiiance uPVC windows, glass railings, and Meshworkz insect blinds.",
    images: [OG_IMAGES.studio.url],
  },
  robots: {
    index: true,
    follow: true,
  },
  other: LOCAL_GEO_META,
};

const jsonLdAbout = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${SITE_URL}/about#webpage`,
  url: `${SITE_URL}/about`,
  name: aboutTitle,
  description: aboutDescription,
  inLanguage: "en-IN",
  mainEntity: {
    "@id": `${SITE_URL}/#store`,
  },
};

const jsonLdBreadcrumb = buildBreadcrumbJsonLd([
  { name: "Home", item: SITE_URL },
  { name: "About Us", item: `${SITE_URL}/about` },
]);

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: sanitizeJsonLd(jsonLdAbout) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: sanitizeJsonLd(jsonLdBreadcrumb) }}
      />
      {children}
    </>
  );
}
