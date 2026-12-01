"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, MapPin, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/UI/Reveal";

interface ProjectImageItem {
  id: string;
  image: string;
  alt: string;
  location: string;
}

const projectImages: ProjectImageItem[] = [
  {
    id: "curtain-wall",
    image: "/images/projects/project-05-curtain-wall.webp",
    alt: "Double-height glass facade and sliding balcony doors installed at Uttarayan, Siliguri",
    location: "Uttarayan, Siliguri",
  },
  {
    id: "villa-railings",
    image: "/images/projects/project-01-residence-railings.webp",
    alt: "Contemporary residence fitted with windows and glass balcony railings at Uttarayan, Siliguri",
    location: "Uttarayan, Siliguri",
  },
  {
    id: "pleated-screen",
    image: "/images/projects/project-03-pleated-screen.webp",
    alt: "Pleated collapsible balcony insect screen installed at Uttarayan, Siliguri",
    location: "Uttarayan, Siliguri",
  },
  {
    id: "terrace-glazing",
    image: "/images/projects/project-02-terrace-glazing.webp",
    alt: "Terrace glass pavilion enclosure and frameless glass balcony railing installation at Uttarayan, Siliguri",
    location: "Uttarayan, Siliguri",
  },
  {
    id: "heritage-windows",
    image: "/images/projects/project-04-heritage-windows.webp",
    alt: "Custom arched and casement window elevation installed at Uttarayan, Siliguri",
    location: "Uttarayan, Siliguri",
  },
  {
    id: "estate-elevation",
    image: "/images/projects/project-06-estate-elevation.webp",
    alt: "Full residential exterior window installation across multiple floors at Uttarayan, Siliguri",
    location: "Uttarayan, Siliguri",
  },
];

export default function ProjectGallery() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(20);

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    const totalScroll = scrollWidth - clientWidth;
    if (totalScroll > 0) {
      setScrollProgress(20 + (scrollLeft / totalScroll) * 80);
    }
  };

  const scrollByAmount = (dir: "prev" | "next") => {
    if (!scrollRef.current) return;
    const step = Math.max(280, Math.round(scrollRef.current.clientWidth * 0.7));
    scrollRef.current.scrollBy({
      left: dir === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="project-gallery"
      className="status-section relative overflow-hidden py-12 sm:py-16 lg:py-[76px] sbk-surface-ivory scroll-mt-24"
    >
      {/* Subtle blueprint texture & warm studio light */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 sbk-pattern-grid opacity-75" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 -left-16 w-[400px] h-[400px] rounded-full bg-[#e9dccb]/35 blur-3xl" />

      <div className="status-container relative z-10 max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-20">
        {/* Clean Minimal Header + Slider Controls */}
        <Reveal variant="up">
          <div className="flex items-center justify-between gap-4 mb-6 sm:mb-8">
            <h2 className="text-xl sm:text-2xl lg:text-[28px] font-medium text-[#332f2c] tracking-tight">
              Recent installations in Siliguri &amp; North Bengal
            </h2>

            <div className="flex items-center gap-3 shrink-0">
              <Link
                href="/gallery"
                className="group hidden sm:inline-flex items-center gap-1.5 text-xs sm:text-sm font-normal text-[#332f2c] border-b border-[#332f2c] pb-0.5 hover:text-[#ff5d55] hover:border-[#ff5d55] transition-colors mr-2"
              >
                <span>View gallery</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <button
                type="button"
                onClick={() => scrollByAmount("prev")}
                aria-label="Previous installation photos"
                className="w-9 h-9 rounded-full border border-[#dcd7d0] bg-white text-[#4a4541] hover:border-[#4a4541] hover:scale-105 active:scale-95 flex items-center justify-center transition-all duration-200 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByAmount("next")}
                aria-label="Next installation photos"
                className="w-9 h-9 rounded-full border border-[#dcd7d0] bg-white text-[#4a4541] hover:border-[#4a4541] hover:scale-105 active:scale-95 flex items-center justify-center transition-all duration-200 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Horizontal Image Slider */}
        <Reveal variant="fade" delay={80}>
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex gap-4 sm:gap-5 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-2"
          >
            {projectImages.map((item) => (
              <div
                key={item.id}
                className="group relative shrink-0 w-[72vw] sm:w-[280px] lg:w-[330px] aspect-[4/5] rounded-md overflow-hidden bg-stone-200 snap-start shadow-2xs hover:shadow-lg transition-shadow duration-300"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 72vw, 330px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                {item.location && (
                  <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-xs text-[11px] font-medium text-white tracking-wide transition-transform duration-300 group-hover:-translate-y-0.5">
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span>{item.location}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Reveal>

        {/* Subtle Progress Track */}
        <div className="mt-5 w-full max-w-[320px] h-0.5 bg-[#dcd7d0] rounded-full overflow-hidden mx-auto">
          <div
            className="h-full bg-[#ff5d55] transition-all duration-150 rounded-full"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </div>
    </section>
  );
}
