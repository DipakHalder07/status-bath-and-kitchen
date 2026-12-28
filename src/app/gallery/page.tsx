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
  objectPosition?: string;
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
    objectPosition: "object-[50%_45%]",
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
    objectPosition: "object-[50%_58%]",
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

        {/* Filter Bar + Symmetrical 3-Column Architectural Grid */}
        <section className="relative overflow-hidden w-full sbk-surface-ivory py-12 sm:py-16 lg:py-20">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 sbk-pattern-dots opacity-45" />

          <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-20">
            {/* Photo Filter Tabs */}
            <Reveal variant="fade">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-5 border-b border-[#e7dfd6]">
                <div className="flex flex-wrap items-center gap-2.5">
                  {filterTabs.map((tab) => {
                    const isActive = activeFilter === tab;
                    const count =
                      tab === "All Photos"
                        ? galleryItems.length
                        : galleryItems.filter((item) => item.category === tab).length;
                    return (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setActiveFilter(tab)}
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 active:scale-95 cursor-pointer ${
                          isActive
                            ? "bg-[#332f2c] text-white shadow-xs"
                            : "bg-[#f5f0ea] text-[#4a4541] hover:bg-[#ebe3d8]"
                        }`}
                      >
                        <span>{tab}</span>
                        <span
                          className={`text-[11px] tabular-nums ${
                            isActive ? "text-white/75" : "text-[#76716d]"
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <span className="text-xs text-[#76716d] tabular-nums">
                  Showing {visibleItems.length} of {galleryItems.length} photos
                </span>
              </div>
            </Reveal>

            {/* Symmetrical 3-Column Grid (uniform 4:3 framing, aligned rows & breathing space) */}
            <div
              key={activeFilter}
              className="sbk-stagger grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
            >
              {visibleItems.map((item) => (
                <figure
                  key={item.id}
                  className="group m-0 flex flex-col overflow-hidden rounded-xl bg-white border border-[#eae3da] shadow-[0_2px_12px_-6px_rgba(51,47,44,0.08)] hover:border-[#dcd3c8] hover:shadow-[0_12px_28px_-14px_rgba(51,47,44,0.16)] transition-all duration-300"
                >
                  <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#f5f0ea]">
                    <Image
                      src={item.src}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className={`object-cover ${item.objectPosition ?? "object-center"} transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
                    />
                  </div>

                  <figcaption className="px-4 py-3.5 flex flex-col gap-1">
                    <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-[#ff5d55]">
                      {item.category}
                    </span>
                    <p className="text-xs sm:text-[13px] font-medium text-[#332f2c] leading-snug line-clamp-1">
                      {item.title}
                    </p>
                  </figcaption>
                </figure>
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
