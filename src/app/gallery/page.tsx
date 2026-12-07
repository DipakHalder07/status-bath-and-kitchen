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
  | "Home Installations"
  | "Experience Studio";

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
    id: "kitchen-03",
    src: "/images/gallery/kitchen-03.webp",
    width: 1200,
    height: 800,
    title: "Terracotta Blush & Oak Studio Island Kitchen",
    category: "Experience Studio",
  },
  {
    id: "kitchen-20",
    src: "/images/gallery/kitchen-20.webp",
    width: 1200,
    height: 901,
    title: "Warm Beige High-Gloss Handleless U-Kitchen",
    category: "Home Installations",
  },
  {
    id: "kitchen-07",
    src: "/images/gallery/kitchen-07.webp",
    width: 900,
    height: 1200,
    title: "Sage Green & Walnut Kitchen under Timber Planks & Globes",
    category: "Home Installations",
  },
  {
    id: "kitchen-01",
    src: "/images/gallery/kitchen-01.webp",
    width: 1200,
    height: 800,
    title: "Stone Charcoal & White Waterfall Island Kitchen",
    category: "Experience Studio",
  },
  {
    id: "kitchen-12",
    src: "/images/gallery/kitchen-12.webp",
    width: 1200,
    height: 900,
    title: "Olive Sage Handleless U-Kitchen with Built-In Oven",
    category: "Home Installations",
  },
  {
    id: "kitchen-04",
    src: "/images/gallery/kitchen-04.webp",
    width: 1200,
    height: 800,
    title: "Warm Taupe Handleless Kitchen with Lit Bi-Fold Cabinets",
    category: "Experience Studio",
  },
  {
    id: "kitchen-21",
    src: "/images/gallery/kitchen-21.webp",
    width: 901,
    height: 1200,
    title: "Fluted Wood Breakfast Island & Amber Globe Bar Unit",
    category: "Home Installations",
  },
  {
    id: "kitchen-02",
    src: "/images/gallery/kitchen-02.webp",
    width: 1200,
    height: 800,
    title: "White & Natural Birch Kitchen with Aqua Glass Backsplash",
    category: "Experience Studio",
  },
  {
    id: "kitchen-09",
    src: "/images/gallery/kitchen-09.webp",
    width: 1200,
    height: 900,
    title: "Matte White & Slate U-Kitchen with Lit Timber Skylight",
    category: "Home Installations",
  },
  {
    id: "kitchen-16",
    src: "/images/gallery/kitchen-16.webp",
    width: 1200,
    height: 900,
    title: "Anthracite Shaker Island Showroom Kitchen & Oven Pantry",
    category: "Experience Studio",
  },
  {
    id: "kitchen-23",
    src: "/images/gallery/kitchen-23.webp",
    width: 1200,
    height: 901,
    title: "Almond Classic Shaker Kitchen & Peninsula Counter",
    category: "Home Installations",
  },
  {
    id: "kitchen-19",
    src: "/images/gallery/kitchen-19.webp",
    width: 1200,
    height: 968,
    title: "Mint Pastel Shaker Kitchen with Illuminated Curio Cabinet",
    category: "Experience Studio",
  },
  {
    id: "kitchen-08",
    src: "/images/gallery/kitchen-08.webp",
    width: 1200,
    height: 900,
    title: "Champagne Gloss L-Kitchen with Smoked Glass Backsplash",
    category: "Home Installations",
  },
  {
    id: "kitchen-13",
    src: "/images/gallery/kitchen-13.webp",
    width: 1200,
    height: 900,
    title: "Classic Cream Heritage Shaker Showroom Kitchen",
    category: "Experience Studio",
  },
  {
    id: "kitchen-05",
    src: "/images/gallery/kitchen-05.webp",
    width: 1200,
    height: 900,
    title: "Gloss White Tall Pantry & Dark Woodgrain Island Kitchen",
    category: "Home Installations",
  },
  {
    id: "kitchen-14",
    src: "/images/gallery/kitchen-14.webp",
    width: 1200,
    height: 900,
    title: "Teak Matte Galley Kitchen behind Smoked Glass Partition",
    category: "Experience Studio",
  },
  {
    id: "kitchen-24",
    src: "/images/gallery/kitchen-24.webp",
    width: 1200,
    height: 901,
    title: "Floor-to-Ceiling Shaker Pantry & Built-In Appliance Wall",
    category: "Home Installations",
  },
  {
    id: "kitchen-15",
    src: "/images/gallery/kitchen-15.webp",
    width: 1200,
    height: 900,
    title: "Fluted Dark Grey Base & White Box Showroom Display",
    category: "Experience Studio",
  },
  {
    id: "kitchen-06",
    src: "/images/gallery/kitchen-06.webp",
    width: 1200,
    height: 900,
    title: "Blush Matte Tall Oven Unit & Satin Greige L-Kitchen",
    category: "Home Installations",
  },
  {
    id: "kitchen-17",
    src: "/images/gallery/kitchen-17.webp",
    width: 1200,
    height: 900,
    title: "Ivory Handleless Kitchen with Vertical Illuminated Display",
    category: "Experience Studio",
  },
  {
    id: "kitchen-10",
    src: "/images/gallery/kitchen-10.webp",
    width: 1200,
    height: 900,
    title: "Wenge Woodgrain Base & Mocha Matte Modular Kitchen",
    category: "Home Installations",
  },
  {
    id: "kitchen-18",
    src: "/images/gallery/kitchen-18.webp",
    width: 1200,
    height: 900,
    title: "Architectural White & Charcoal Island Studio Display",
    category: "Experience Studio",
  },
  {
    id: "kitchen-22",
    src: "/images/gallery/kitchen-22.webp",
    width: 1200,
    height: 901,
    title: "Integrated Oven Tower & Double-Door Refrigerator Wall",
    category: "Home Installations",
  },
  {
    id: "kitchen-11",
    src: "/images/gallery/kitchen-11.webp",
    width: 1200,
    height: 900,
    title: "Metallic Champagne Kitchen with Tinted Glass Wall Units",
    category: "Home Installations",
  },
];

const filterTabs: GalleryCategory[] = [
  "All Photos",
  "Home Installations",
  "Experience Studio",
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
                Siliguri, North Bengal &amp; Sikkim Installations
              </span>
              <h1 className="text-2xl sm:text-3xl lg:text-[38px] font-medium text-[#332f2c] tracking-tight leading-tight">
                Project &amp; Studio Gallery
              </h1>
              <p className="text-xs sm:text-sm text-[#76716d] leading-relaxed">
                Modular kitchens, showroom displays, bespoke finishes, and custom home installations
                crafted across Siliguri, North Bengal, and Sikkim.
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

        {/* Filter Bar + Pure Image Masonry Grid (no videos, zero duplicates, non-clickable) */}
        <section className="relative overflow-hidden w-full sbk-surface-ivory py-12 sm:py-16">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 sbk-pattern-dots opacity-45" />

          <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-20">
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

            {/* Masonry Layout (natural image heights, non-clickable cards, staggered filter reveal) */}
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
