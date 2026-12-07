import type { Metadata } from "next";
import { SITE_URL, BRAND_NAME, OG_IMAGES, LOCAL_GEO_META } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    default: "Designs & Solutions — Modular Kitchens, Wardrobes, Doors & Windows",
    template: "%s | Status Bath and Kitchen",
  },
  description:
    "Explore modular kitchen layouts, custom wardrobes, architectural doors, WAW System Aluminium windows, Ambiiance uPVC windows, glass railings, Meshworkz insect blinds, and built-in Bosch & Siemens appliances across Siliguri, North Bengal & Sikkim.",
  keywords: [
    "Modular Kitchen Designs Siliguri & Sikkim",
    "L-Shaped U-Shaped Island Modular Kitchens",
    "Custom Sliding Hinged Walk-in Wardrobes",
    "WAW System Aluminium Windows Sikkim",
    "Ambiiance uPVC Windows Siliguri & Sikkim",
    "Remson Glass Railings Siliguri",
    "Meshworkz Insect Blinds Screens",
    "Built-in Kitchen Appliances North Bengal & Sikkim",
  ],
  alternates: {
    canonical: "/products",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}/products`,
    siteName: BRAND_NAME,
    title: "Designs & Solutions — Status Bath and Kitchen Siliguri",
    description:
      "Custom designed on site and installed across Siliguri, North Bengal & Sikkim: modular kitchens, wardrobes, doors, WAW System Aluminium & Ambiiance uPVC windows, glass railings, and insect blinds.",
    images: [OG_IMAGES.home],
  },
  twitter: {
    card: "summary_large_image",
    title: "Designs & Solutions | Status Bath and Kitchen",
    description:
      "Modular kitchens, wardrobes, doors, WAW System Aluminium & Ambiiance uPVC windows, glass railings, and Meshworkz insect blinds.",
    images: [OG_IMAGES.home.url],
  },
  robots: {
    index: true,
    follow: true,
  },
  other: LOCAL_GEO_META,
};

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
