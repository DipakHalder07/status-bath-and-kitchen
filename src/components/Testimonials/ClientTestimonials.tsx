"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Play,
  Star,
  ArrowRight,
  X,
  CheckCircle2,
} from "lucide-react";
import { Reveal } from "@/components/UI/Reveal";
import { useCart } from "@/context/CartContext";
import {
  clientVideoTestimonials,
  buildTestimonialsJsonLd,
  type VideoTestimonial,
} from "@/data/testimonialsData";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://statusbathkitchen.com";

interface TestimonialCardProps {
  item: VideoTestimonial;
  isPlaying: boolean;
  onPlay: (id: string) => void;
  onStop: () => void;
  onConsult: (category: string) => void;
  index: number;
}

function TestimonialCard({
  item,
  isPlaying,
  onPlay,
  onStop,
  onConsult,
  index,
}: TestimonialCardProps) {
  return (
    <Reveal
      variant="up"
      delay={Math.min(index * 70, 280)}
      as="article"
      className="status-card group shrink-0 w-[76vw] sm:w-[272px] lg:w-[296px] snap-start rounded-xl bg-white/95 border border-[#e5dfd6] hover:border-[#ff5d55]/60 shadow-[0_12px_32px_-16px_rgba(33,27,23,0.2)] hover:shadow-[0_20px_42px_-16px_rgba(33,27,23,0.28)] transition-all duration-300 flex flex-col overflow-hidden"
    >
      <figure className="flex flex-col flex-1 m-0">
        {/* 9:16 Portrait Video / Lazy Poster Frame */}
        <div className="relative w-full aspect-[9/16] bg-[#1e1b18] overflow-hidden">
          {isPlaying ? (
            <>
              <video
                src={item.videoSrc}
                poster={item.posterSrc}
                controls
                autoPlay
                playsInline
                preload="metadata"
                onEnded={onStop}
                aria-label={`${item.clientName} testimonial video on ${item.solutionCategory}`}
                className="w-full h-full object-cover bg-black"
              />
              <button
                type="button"
                onClick={onStop}
                aria-label={`Close video player for ${item.clientName}`}
                className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-black/65 hover:bg-[#ff5d55] text-white backdrop-blur-xs flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => onPlay(item.id)}
              aria-label={`Play video testimonial by ${item.clientName} from ${item.roleOrLocation}`}
              className="relative block w-full h-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#ff5d55]"
            >
              <Image
                src={item.posterSrc}
                alt={`${item.clientName} — ${item.headline} (${item.city})`}
                width={item.width}
                height={item.height}
                sizes="(max-width: 640px) 76vw, 296px"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />

              {/* Subtle bottom scrim to keep badges & text crisp */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/25"
              />

              {/* Top metadata pills */}
              <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-xs text-[11px] font-medium text-white tracking-wide">
                  <CheckCircle2 className="w-3 h-3 text-[#ff5d55] shrink-0" />
                  Verified client
                </span>
                <span className="px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-xs text-[11px] font-medium text-white tabular-nums">
                  {item.durationLabel}
                </span>
              </div>

              {/* Center Play CTA */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="w-14 h-14 rounded-full bg-white/95 text-[#ff5d55] group-hover:bg-[#ff5d55] group-hover:text-white group-hover:scale-110 shadow-[0_10px_28px_rgba(0,0,0,0.35)] flex items-center justify-center transition-all duration-300">
                  <Play className="w-6 h-6 fill-current ml-0.5" />
                </span>
              </div>

              {/* Bottom identity badge inside frame */}
              <div className="absolute bottom-3 inset-x-3 text-white">
                <p className="text-[11px] font-medium uppercase tracking-wider text-white/85 truncate">
                  {item.solutionCategory}
                </p>
                <p className="text-sm font-medium text-white truncate mt-0.5">
                  {item.headline}
                </p>
              </div>
            </button>
          )}
        </div>

        {/* Search-indexable caption, quote & location */}
        <figcaption className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3.5 bg-white">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div
                className="inline-flex items-center gap-0.5 text-[#ff5d55]"
                aria-label="Rated 5 out of 5 stars"
              >
                {Array.from({ length: 5 }).map((_, starIdx) => (
                  <Star
                    key={starIdx}
                    className="w-3.5 h-3.5 fill-current"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#706a65] truncate">
                <MapPin className="w-3 h-3 text-[#ff5d55] shrink-0" aria-hidden="true" />
                <span className="truncate">{item.city.split(",")[0]}</span>
              </span>
            </div>

            <blockquote className="text-[13px] sm:text-sm leading-relaxed text-[#4a4541] line-clamp-3">
              &ldquo;{item.quote}&rdquo;
            </blockquote>
          </div>

          <div className="pt-3 border-t border-[#efeae2] flex items-end justify-between gap-2">
            <div className="min-w-0">
              <cite className="not-italic block text-sm font-semibold text-[#332f2c] truncate">
                {item.clientName}
              </cite>
              <p className="text-xs text-[#706a65] truncate">
                {item.roleOrLocation}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onConsult(item.consultationType)}
              aria-label={`Enquire about ${item.consultationType}`}
              className="shrink-0 w-8 h-8 rounded-full bg-[#f5f0ea] text-[#332f2c] hover:bg-[#ff5d55] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              title={`Enquire about ${item.consultationType}`}
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </figcaption>
      </figure>
    </Reveal>
  );
}

export default function ClientTestimonials() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(20);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const { openConsultation } = useCart();

  const jsonLd = useMemo(() => buildTestimonialsJsonLd(SITE_URL), []);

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
    const step = Math.max(300, Math.round(scrollRef.current.clientWidth * 0.72));
    scrollRef.current.scrollBy({
      left: dir === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="client-testimonials"
      aria-labelledby="client-testimonials-heading"
      className="status-section relative overflow-hidden py-12 sm:py-16 lg:py-[76px] sbk-surface-sand scroll-mt-24"
    >
      {/* Schema.org VideoObject + Review structured data for search indexing */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Architectural blueprint texture & warm studio light accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 sbk-pattern-grid opacity-75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-10 w-[420px] h-[420px] rounded-full bg-[#ff5d55]/[0.06] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-16 w-[380px] h-[380px] rounded-full bg-[#e3c19d]/30 blur-3xl"
      />

      <div className="status-container relative z-10 max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-20">
        {/* Header + Slider Controls */}
        <Reveal variant="up">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-9">
            <div className="max-w-2xl">
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#ff5d55] mb-2">
                Client Stories &middot; Siliguri &amp; North Bengal
              </p>
              <h2
                id="client-testimonials-heading"
                className="text-xl sm:text-2xl lg:text-[28px] font-medium text-[#332f2c] tracking-tight"
              >
                Trusted by homeowners, hotels &amp; builders
              </h2>
              <p className="text-sm text-[#706a65] mt-1.5 leading-relaxed">
                Hear directly from families in Uttorayon, Siliguri, Trinity Hotel
                Banquet &amp; Spa, and Home Square Mall on product quality, sound
                insulation, and after-sales support.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0 self-start sm:self-end">
              <button
                type="button"
                onClick={() => openConsultation("Showroom Visit")}
                className="group hidden sm:inline-flex items-center gap-1.5 text-xs sm:text-sm font-normal text-[#332f2c] border-b border-[#332f2c] pb-0.5 hover:text-[#ff5d55] hover:border-[#ff5d55] transition-colors mr-2 cursor-pointer"
              >
                <span>Plan your project</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              <button
                type="button"
                onClick={() => scrollByAmount("prev")}
                aria-label="Previous client testimonial videos"
                className="w-9 h-9 rounded-full border border-[#dcd7d0] bg-white text-[#4a4541] hover:border-[#4a4541] hover:scale-105 active:scale-95 flex items-center justify-center transition-all duration-200 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByAmount("next")}
                aria-label="Next client testimonial videos"
                className="w-9 h-9 rounded-full border border-[#dcd7d0] bg-white text-[#4a4541] hover:border-[#4a4541] hover:scale-105 active:scale-95 flex items-center justify-center transition-all duration-200 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Horizontal 9:16 Video Testimonial Carousel */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          role="region"
          aria-label="Client video testimonials carousel"
          className="flex gap-4 sm:gap-5 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-2"
        >
          {clientVideoTestimonials.map((item, idx) => (
            <TestimonialCard
              key={item.id}
              item={item}
              index={idx}
              isPlaying={activeVideoId === item.id}
              onPlay={(id) => setActiveVideoId(id)}
              onStop={() => setActiveVideoId(null)}
              onConsult={(category) => openConsultation(category)}
            />
          ))}
        </div>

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

