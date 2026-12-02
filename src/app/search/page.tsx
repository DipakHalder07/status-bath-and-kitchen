import React, { Suspense } from "react";
import type { Metadata } from "next";
import SearchClient from "./SearchClient";
import { BRAND_NAME, OG_IMAGES, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Search Designs, Products & Guides",
  description:
    "Search modular kitchens, wardrobes, WAW System Aluminium & Ambiiance uPVC windows, glass railings, built-in appliances, Meshworkz insect blinds, and design guides at Status Bath and Kitchen.",
  alternates: {
    canonical: "/search",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}/search`,
    siteName: BRAND_NAME,
    title: `Search | ${BRAND_NAME}`,
    description:
      "Find modular kitchens, wardrobes, windows, railings, appliances, and architectural guides across Status Bath and Kitchen.",
    images: [OG_IMAGES.home],
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white text-[#76716d]">
          Loading search...
        </div>
      }
    >
      <SearchClient />
    </Suspense>
  );
}
