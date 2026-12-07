import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import PageScrollBar from "@/components/UI/PageScrollBar";
import SbkPageTransition from "@/components/UI/SbkPageTransition";
import {
  SITE_URL,
  BRAND_NAME,
  OG_IMAGES,
  LOCAL_GEO_META,
  buildRootJsonLd,
  sanitizeJsonLd,
} from "@/lib/seo";

const outfitFont = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
  fallback: ["Helvetica Neue", "Helvetica", "Arial", "sans-serif"],
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: BRAND_NAME,
  title: {
    default:
      "Status Bath and Kitchen Siliguri, North Bengal & Sikkim | Modular Kitchens, Windows, Wardrobes & Railings",
    template: "%s | Status Bath and Kitchen",
  },
  description:
    "Status Bath and Kitchen on Sevoke Road, Siliguri designs, supplies, and installs modular kitchens, WAW System Aluminium & Ambiiance uPVC windows, wardrobes, architectural doors, glass railings, built-in appliances, and Meshworkz insect blinds across Siliguri, North Bengal & Sikkim.",
  keywords: [
    "Status Bath and Kitchen",
    "Status Bath and Kitchen Siliguri",
    "Status Bath and Kitchen Sikkim",
    "Modular Kitchens Siliguri",
    "Modular Kitchens North Bengal",
    "Modular Kitchens Sikkim",
    "Modular Kitchens Gangtok",
    "Sevoke Road Modular Kitchen Showroom",
    "Uttarayan Siliguri Windows & Kitchens",
    "WAW System Aluminium Windows",
    "System Aluminium Windows Siliguri & Sikkim",
    "Ambiiance uPVC Windows",
    "uPVC Windows Siliguri & Sikkim",
    "Bespoke Wardrobes Siliguri",
    "Walk-in Closets North Bengal & Sikkim",
    "Architectural Doors Siliguri",
    "Glass Railings Siliguri & Sikkim",
    "Remson Glass Railings",
    "Built-in Kitchen Appliances",
    "Bosch Siemens Kitchen Appliances Siliguri",
    "Meshworkz Insect Blinds",
    "Pleated Insect Screens Siliguri",
    "Greenply Modular Kitchens",
    "Hafele Kitchen Fittings Siliguri",
  ],
  authors: [{ name: BRAND_NAME, url: SITE_URL }],
  creator: BRAND_NAME,
  publisher: BRAND_NAME,
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: BRAND_NAME,
    title:
      "Status Bath and Kitchen Siliguri, North Bengal & Sikkim | Modular Kitchens, Windows & Railings",
    description:
      "Bespoke modular kitchens, WAW System Aluminium & Ambiiance uPVC windows, fitted wardrobes, architectural doors, glass railings, built-in appliances, and Meshworkz insect blinds across Siliguri, North Bengal & Sikkim.",
    images: [OG_IMAGES.home],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Status Bath and Kitchen Siliguri, North Bengal & Sikkim | Modular Kitchens, Windows & Railings",
    description:
      "Modular kitchens, WAW System Aluminium & Ambiiance uPVC windows, wardrobes, doors, glass railings, appliances, and Meshworkz insect blinds serving Siliguri, North Bengal & Sikkim.",
    images: [OG_IMAGES.home.url],
    creator: "@statusbathkitchen",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/images/status-kw-icon-orange.png" },
      { url: "/images/status-kw-icon-orange.png", sizes: "64x64", type: "image/png" },
      { url: "/images/status-bk-icon.png", sizes: "256x256", type: "image/png" },
    ],
    apple: [
      { url: "/images/status-kw-apple-icon-orange.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: ["/images/status-kw-icon-orange.png"],
  },
  other: LOCAL_GEO_META,
  category: "Home Architecture, Modular Kitchens, Windows & Railings",
};

const jsonLdRoot = buildRootJsonLd();

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${outfitFont.variable} h-full antialiased font-sans`}
      suppressHydrationWarning
    >
      <head>
        {/* Decide before first paint whether the home intro loader plays:
            only on the first page load of the browser session, and only on "/". */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var p=location.pathname==="/";try{var s=sessionStorage,k="sbk-intro-seen";if(s.getItem(k))return;s.setItem(k,"1")}catch(e){}if(p)document.documentElement.classList.add("sbk-intro-play")})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: sanitizeJsonLd(jsonLdRoot) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-white text-[#4a4541] selection:bg-red-100 selection:text-red-900">
        <CartProvider>
          <SbkPageTransition>{children}</SbkPageTransition>
        </CartProvider>
        <PageScrollBar />
      </body>
    </html>
  );
}
