import React, { Suspense } from "react";
import type { Metadata } from "next";
import BlogListClient from "./BlogListClient";
import {
  SITE_URL,
  BRAND_NAME,
  OG_IMAGES,
  LOCAL_GEO_META,
  buildBreadcrumbJsonLd,
  sanitizeJsonLd,
} from "@/lib/seo";

const blogTitle = "Design Ideas, Home Guides & Modular Living Blog";
const blogDescription =
  "Explore architectural guides, modular kitchen layouts, WAW System Aluminium vs Ambiiance uPVC window advice, wardrobe space planning, and glass railing insights for Siliguri, North Bengal & Sikkim homes.";

export const metadata: Metadata = {
  title: blogTitle,
  description: blogDescription,
  keywords: [
    "Modular Kitchen Design Ideas Siliguri & Sikkim",
    "uPVC vs System Aluminium Windows India",
    "Wardrobe Space Planning Guide",
    "Kitchen Countertop Quartz Granite Guide",
    "Glass Railing Balustrade Safety Guide",
    "Status Bath and Kitchen Blog",
  ],
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: `${blogTitle} | ${BRAND_NAME}`,
    description:
      "Space planning tips, ergonomic modular kitchen layouts, window system comparisons, and wardrobe guides from Status Bath and Kitchen serving Siliguri, North Bengal & Sikkim.",
    url: `${SITE_URL}/blog`,
    siteName: BRAND_NAME,
    locale: "en_IN",
    type: "website",
    images: [OG_IMAGES.blog],
  },
  twitter: {
    card: "summary_large_image",
    title: "Design Ideas & Home Architecture Blog | Status Bath and Kitchen",
    description:
      "Modular kitchen layouts, window system guides, and custom wardrobe insights from our Siliguri studio.",
    images: [OG_IMAGES.blog.url],
  },
  robots: {
    index: true,
    follow: true,
  },
  other: LOCAL_GEO_META,
};

const jsonLdBlog = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": `${SITE_URL}/blog#blog`,
  url: `${SITE_URL}/blog`,
  name: `${blogTitle} — ${BRAND_NAME}`,
  description: blogDescription,
  inLanguage: "en-IN",
  publisher: {
    "@id": `${SITE_URL}/#store`,
  },
};

const jsonLdBreadcrumb = buildBreadcrumbJsonLd([
  { name: "Home", item: SITE_URL },
  { name: "Design Ideas & Blog", item: `${SITE_URL}/blog` },
]);

export default function BlogPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: sanitizeJsonLd(jsonLdBlog) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: sanitizeJsonLd(jsonLdBreadcrumb) }}
      />
      <Suspense
        fallback={
          <div className="min-h-screen flex items-center justify-center bg-white text-[#76716d]">
            Loading design articles...
          </div>
        }
      >
        <BlogListClient />
      </Suspense>
    </>
  );
}
