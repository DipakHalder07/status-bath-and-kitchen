import type { Metadata } from "next";
import {
  SITE_URL,
  BRAND_NAME,
  OG_IMAGES,
  LOCAL_GEO_META,
  buildBreadcrumbJsonLd,
  sanitizeJsonLd,
} from "@/lib/seo";

const contactTitle = "Contact Us — Showroom Location, Consultation & WhatsApp";
const contactDescription =
  "Visit Status Bath and Kitchen at 3rd Floor, Satyam Plaza, Sevoke Road, Siliguri. Serving Siliguri, North Bengal & Sikkim. Connect on WhatsApp (+91 98320 95793) or schedule an on-site measurement and design consultation.";

export const metadata: Metadata = {
  title: contactTitle,
  description: contactDescription,
  keywords: [
    "Contact Status Bath and Kitchen Siliguri & Sikkim",
    "Satyam Plaza Sevoke Road Showroom",
    "Modular Kitchen Consultation Siliguri & Sikkim",
    "Window & Railing Quote North Bengal & Sikkim",
    "Status Bath and Kitchen Phone Number",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}/contact`,
    siteName: BRAND_NAME,
    title: "Contact Status Bath and Kitchen | Showroom Visit & Consultation",
    description:
      "Plan your modular kitchen, custom wardrobe, WAW System Aluminium or Ambiiance uPVC windows, glass railings, and insect blinds across Siliguri, North Bengal & Sikkim. Visit Satyam Plaza, Sevoke Road or WhatsApp +91 98320 95793.",
    images: [OG_IMAGES.studio],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Status Bath and Kitchen | Siliguri Showroom & WhatsApp",
    description:
      "Visit our Experience Studio on Sevoke Road, Siliguri or message us on WhatsApp (+91 98320 95793) — serving Siliguri, North Bengal & Sikkim.",
    images: [OG_IMAGES.studio.url],
  },
  robots: {
    index: true,
    follow: true,
  },
  other: LOCAL_GEO_META,
};

const jsonLdContact = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${SITE_URL}/contact#webpage`,
  url: `${SITE_URL}/contact`,
  name: contactTitle,
  description: contactDescription,
  inLanguage: "en-IN",
  mainEntity: {
    "@id": `${SITE_URL}/#store`,
  },
};

const jsonLdBreadcrumb = buildBreadcrumbJsonLd([
  { name: "Home", item: SITE_URL },
  { name: "Contact Us", item: `${SITE_URL}/contact` },
]);

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: sanitizeJsonLd(jsonLdContact) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: sanitizeJsonLd(jsonLdBreadcrumb) }}
      />
      {children}
    </>
  );
}
