"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, ExternalLink, CalendarCheck } from "lucide-react";
import Navbar from "@/components/Header/Navbar";
import MobileDrawer from "@/components/Header/MobileDrawer";
import Footer from "@/components/Footer/Footer";
import ConsultationModal from "@/components/Modals/ConsultationModal";
import Toast from "@/components/UI/Toast";
import { useCart } from "@/context/CartContext";
import { siteBrand } from "@/data/statusData";
import { Reveal } from "@/components/UI/Reveal";

type GalleryCategory =
  | "All Photos"
  | "Modular Kitchens"
  | "Showroom & Finishes"
  | "Doors & Partitions";

interface GalleryItem {
  id: string;
  src: string;
  width: number;
  height: number;
  title: string;
  category: Exclude<GalleryCategory, "All Photos">;
}

const galleryItems: GalleryItem[] = [
  {
    id: "gmb-01",
    src: "/images/gmb/gmb-01.webp",
    width: 390,
    height: 650,
    title: "Fluted & Solid Wood Shutter Sample Board",
    category: "Showroom & Finishes",
  },
  {
    id: "gmb-02",
    src: "/images/gmb/gmb-02.webp",
    width: 390,
    height: 650,
    title: "Custom Lacquer & Matte Shutter Profiles",
    category: "Showroom & Finishes",
  },
  {
    id: "gmb-03",
    src: "/images/gmb/gmb-03.webp",
    width: 390,
    height: 488,
    title: "Georgian-Bar White Sliding Glass Patio Doors",
    category: "Doors & Partitions",
  },
  {
    id: "gmb-04",
    src: "/images/gmb/gmb-04.webp",
    width: 390,
    height: 390,
    title: "Slim Black Grid Glass Dining Partition",
    category: "Doors & Partitions",
  },
  {
    id: "gmb-05",
    src: "/images/gmb/gmb-05.webp",
    width: 390,
    height: 650,
    title: "Two-Tone Island Counter with Bar Stools",
    category: "Modular Kitchens",
  },
  {
    id: "gmb-06",
    src: "/images/gmb/gmb-06.webp",
    width: 390,
    height: 650,
    title: "Classic White Glass-Front Cabinets & Breakfast Return",
    category: "Modular Kitchens",
  },
  {
    id: "gmb-07",
    src: "/images/gmb/gmb-07.webp",
    width: 390,
    height: 326,
    title: "Handleless Matte White Peninsula Kitchen Counter",
    category: "Modular Kitchens",
  },
  {
    id: "gmb-08",
    src: "/images/gmb/gmb-08.webp",
    width: 390,
    height: 650,
    title: "Double-Height Timber Chalet Modular Kitchen",
    category: "Modular Kitchens",
  },
  {
    id: "gmb-09",
    src: "/images/gmb/gmb-09.webp",
    width: 390,
    height: 650,
    title: "Classic Cream Shaker Kitchen with Overhead Storage",
    category: "Modular Kitchens",
  },
  {
    id: "gmb-10",
    src: "/images/gmb/gmb-10.webp",
    width: 390,
    height: 488,
    title: "Champagne Gloss L-Kitchen with Fluted Wood Wall",
    category: "Modular Kitchens",
  },
  {
    id: "gmb-11",
    src: "/images/gmb/gmb-11.webp",
    width: 390,
    height: 278,
    title: "Champagne Handleless U-Kitchen with Loft Cabinets",
    category: "Modular Kitchens",
  },
  {
    id: "gmb-12",
    src: "/images/gmb/gmb-12.webp",
    width: 390,
    height: 278,
    title: "Coral Quartz Composite Undermount Kitchen Sink",
    category: "Showroom & Finishes",
  },
  {
    id: "gmb-13",
    src: "/images/gmb/gmb-13.webp",
    width: 390,
    height: 278,
    title: "Teak Woodgrain Kitchen with Mosaic Tile Island",
    category: "Modular Kitchens",
  },
  {
    id: "gmb-14",
    src: "/images/gmb/gmb-14.webp",
    width: 390,
    height: 278,
    title: "Pastel Olive U-Shaped Kitchen with Black Granite",
    category: "Modular Kitchens",
  },
  {
    id: "gmb-15",
    src: "/images/gmb/gmb-15.webp",
    width: 390,
    height: 650,
    title: "Sage Olive Classic Shaker Kitchen Installation",
    category: "Modular Kitchens",
  },
  {
    id: "gmb-16",
    src: "/images/gmb/gmb-16.webp",
    width: 390,
    height: 326,
    title: "Greige Glossy U-Kitchen with Tinted Glass Wall Units",
    category: "Modular Kitchens",
  },
  {
    id: "gmb-17",
    src: "/images/gmb/gmb-17.webp",
    width: 390,
    height: 278,
    title: "Showroom Fluted-Glass Wall Cabinet Kitchen Display",
    category: "Showroom & Finishes",
  },
  {
    id: "gmb-18",
    src: "/images/gmb/gmb-18.webp",
    width: 390,
    height: 278,
    title: "White Shaker Showroom Kitchen with Built-In Oven",
    category: "Showroom & Finishes",
  },
  {
    id: "gmb-19",
    src: "/images/gmb/gmb-19.webp",
    width: 390,
    height: 278,
    title: "Charcoal Showroom Kitchen with Tall Oven Tower & Island",
    category: "Showroom & Finishes",
  },
  {
    id: "gmb-20",
    src: "/images/gmb/gmb-20.webp",
    width: 390,
    height: 326,
    title: "Warm Yellow & Black Granite Island Kitchen",
    category: "Modular Kitchens",
  },
  {
    id: "gmb-21",
    src: "/images/gmb/gmb-21.webp",
    width: 390,
    height: 278,
    title: "Status Experience Studio Island Kitchen Display",
    category: "Showroom & Finishes",
  },
  {
    id: "gmb-22",
    src: "/images/gmb/gmb-22.webp",
    width: 390,
    height: 278,
    title: "Metallic Graphite Matte Showroom Kitchen",
    category: "Showroom & Finishes",
  },
  {
    id: "gmb-23",
    src: "/images/gmb/gmb-23.webp",
    width: 390,
    height: 278,
    title: "White Modular Kitchen with Glass Corner & Wood Slats",
    category: "Modular Kitchens",
  },
  {
    id: "gmb-24",
    src: "/images/gmb/gmb-24.webp",
    width: 390,
    height: 278,
    title: "Cream Kitchen with Lit Glass Pantry & Subway Tile",
    category: "Modular Kitchens",
  },
  {
    id: "gmb-25",
    src: "/images/gmb/gmb-25.webp",
    width: 390,
    height: 650,
    title: "White & Timber L-Kitchen with Wooden Slat Screen",
    category: "Modular Kitchens",
  },
  {
    id: "gmb-26",
    src: "/images/gmb/gmb-26.webp",
    width: 390,
    height: 278,
    title: "Glossy Lime & White Compact Modular Kitchen",
    category: "Modular Kitchens",
  },
  {
    id: "gmb-27",
    src: "/images/gmb/gmb-27.webp",
    width: 390,
    height: 278,
    title: "Timber Loft Dining & Floor-to-Ceiling Cabinetry",
    category: "Modular Kitchens",
  },
];

const filterTabs: GalleryCategory[] = [
  "All Photos",
  "Modular Kitchens",
  "Showroom & Finishes",
  "Doors & Partitions",
];

export default function GalleryPage() {
  const { openConsultation } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>("All Photos");

  const visibleItems =
    activeFilter === "All Photos"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  const mapsUrl =
    siteBrand.googleMapsUrl || "https://maps.app.goo.gl/dZLK9Ftxr3X9ogdX7";

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#4a4541] font-sans">
      <Navbar forceSolid={true} onMobileMenuToggle={() => setIsMobileMenuOpen(true)} />
      <MobileDrawer isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />

      <main className="flex-1 w-full pt-28 sm:pt-36">
        {/* Breadcrumb */}
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-20">
          <nav aria-label="Breadcrumb" className="py-4 text-[14px] text-[#76716d]">
            <ol className="flex items-center space-x-2">
              <li>
                <Link href="/" className="hover:text-[#4a4541] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <span className="text-[#dcd7d0]">/</span>
              </li>
              <li className="font-medium text-[#4a4541]">Gallery</li>
            </ol>
          </nav>
        </div>

        {/* Header Strip */}
        <section className="relative overflow-hidden w-full sbk-surface-sand py-10 sm:py-14 border-y border-[#e7dfd6]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 sbk-pattern-grid opacity-80" />
          <div aria-hidden="true" className="pointer-events-none absolute -top-24 right-10 w-[400px] h-[300px] rounded-full bg-[#ff5d55]/[0.05] blur-3xl" />

          <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-20 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <Reveal variant="up" className="max-w-2xl space-y-2.5">
              <span className="text-xs font-medium text-[#ff5d55] uppercase tracking-wider block">
                Siliguri &amp; North Bengal Installations
              </span>
              <h1 className="text-2xl sm:text-3xl lg:text-[38px] font-medium text-[#332f2c] tracking-tight leading-tight">
                Project &amp; Studio Gallery
              </h1>
              <p className="text-xs sm:text-sm text-[#76716d] leading-relaxed">
                Real kitchens, showroom displays, shutter finishes, and home installations completed
                across Siliguri and North Bengal.
              </p>
            </Reveal>

            <Reveal variant="fade" delay={80} className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="status-btn-outline inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-[#4a4541] bg-white hover:bg-[#4a4541] text-[#4a4541] hover:text-white text-xs sm:text-sm font-medium"
              >
                <MapPin className="w-4 h-4" />
                <span>Google Maps Profile</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => openConsultation("Gallery Enquiry")}
                className="status-btn-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#ff5d55] hover:bg-[#e5473f] text-white text-xs sm:text-sm font-medium shadow-xs cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Book Studio Visit</span>
              </button>
            </Reveal>
          </div>
        </section>

        {/* Filter Bar + Pure Image Masonry Grid (no videos, zero duplicates) */}
        <section className="w-full bg-white py-12 sm:py-16">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-20">
            {/* Photo Filter Tabs */}
            <Reveal variant="fade">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-[#ece7e1]">
                <div className="flex flex-wrap items-center gap-2">
                  {filterTabs.map((tab) => {
                    const isActive = activeFilter === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setActiveFilter(tab)}
                        className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 active:scale-95 cursor-pointer ${
                          isActive
                            ? "bg-[#332f2c] text-white shadow-xs"
                            : "bg-[#f5f0ea] text-[#4a4541] hover:bg-[#ebe3d8]"
                        }`}
                      >
                        {tab}
                      </button>
                    );
                  })}
                </div>
                <span className="text-xs text-[#76716d]">
                  {visibleItems.length} photos
                </span>
              </div>
            </Reveal>

            {/* Masonry Layout (natural image heights, non-clickable cards, staggered tab reveal) */}
            <div
              key={activeFilter}
              className="sbk-stagger columns-1 sm:columns-2 md:columns-3 xl:columns-4 gap-4 sm:gap-5 space-y-4 sm:space-y-5"
            >
              {visibleItems.map((item) => (
                <div
                  key={item.id}
                  className="group relative block w-full break-inside-avoid overflow-hidden rounded-lg bg-[#f6f4f0] border border-[#ece7e1] shadow-2xs hover:shadow-md transition-shadow duration-300"
                >
                  <Image
                    src={item.src}
                    alt={item.title}
                    width={item.width}
                    height={item.height}
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
                    className="w-full h-auto block object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />

                  {/* Minimalist caption overlay on hover (non-clickable) */}
                  <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-250 flex items-end p-3.5 text-white">
                    <div className="min-w-0">
                      <span className="text-[10px] uppercase tracking-wider text-white/80 block">
                        {item.category}
                      </span>
                      <p className="text-xs font-medium text-white line-clamp-2 leading-snug mt-0.5">
                        {item.title}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <ConsultationModal />
      <Toast />
    </div>
  );
}
