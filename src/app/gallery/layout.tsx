import type { Metadata } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://statusbathkitchen.com";

export const metadata: Metadata = {
  title: "Project & Studio Gallery — Status Bath & Kitchen Siliguri",
  description:
    "Browse completed modular kitchens, showroom shutter finishes, sliding doors, and custom home installations from Status Bath and Kitchen in Siliguri.",
  alternates: {
    canonical: "/gallery",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${siteUrl}/gallery`,
    siteName: "Status Bath and Kitchen",
    title: "Project & Studio Gallery | Status Bath & Kitchen Siliguri",
    description:
      "Real modular kitchens, shutter finishes, partitions, and Experience Studio photos from Siliguri & North Bengal.",
    images: [
      {
        url: "/images/gallery/kitchen-03.webp",
        width: 1200,
        height: 800,
        alt: "Status Bath and Kitchen — Siliguri modular kitchen showroom & home installations",
      },
    ],
  },
};

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
