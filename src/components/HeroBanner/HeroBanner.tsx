"use client";

import React, { useState, useEffect } from "react";
import { ChevronRight, ChevronLeft, Phone } from "lucide-react";
import { siteBrand } from "@/data/statusData";

interface HeroCopy {
  eyebrow: string;
  headline: string;
  subtext: string;
}

interface HeroSlide extends HeroCopy {
  id: string;
  desktopImg: string;
  mobileImg: string;
  alt: string;
  objectPosition: string;
  mobileCopy?: HeroCopy;
}

const slides: HeroSlide[] = [
  {
    id: "north-bengal-himalayas",
    desktopImg: "/images/hero-himalayas.webp",
    mobileImg: "/images/hero-himalayas-mobile.webp",
    alt: "Himalayan peaks, tranquil turquoise lake, and scenic mountain vista representing Siliguri, North Bengal and Sikkim",
    eyebrow: "Serving Siliguri, North Bengal & Sikkim",
    headline: "Homes crafted for North Bengal & the Hills.",
    subtext:
      "Bespoke modular kitchens, wardrobes, WAW System Aluminium & Ambiiance uPVC windows installed across Siliguri, Darjeeling, Kalimpong & Sikkim.",
    mobileCopy: {
      eyebrow: "Siliguri, North Bengal & Sikkim",
      headline: "Crafted for North Bengal & the Hills.",
      subtext:
        "Modular kitchens, WAW System Aluminium & uPVC windows engineered for hills and plains.",
    },
    objectPosition: "object-center",
  },
  {
    id: "uttorayan-kitchen",
    desktopImg: "/images/hero-uttorayan-original.jpg",
    mobileImg: "/images/hero-mobile-1-kitchen.webp",
    alt: "Custom modular island kitchen installed across Siliguri and North Bengal by Status Bath and Kitchen",
    eyebrow: "Siliguri & North Bengal · Custom Home Interiors",
    headline: "Real kitchens built for Siliguri & North Bengal.",
    subtext: "Custom modular island kitchens and storage crafted across Siliguri & North Bengal by our in-house team.",
    mobileCopy: {
      eyebrow: "Siliguri & North Bengal · Modular Kitchens",
      headline: "Modular kitchens for Siliguri & North Bengal.",
      subtext: "Explore fluted islands, built-in appliances & German hardware crafted across North Bengal.",
    },
    objectPosition: "object-[50%_38%] md:object-[50%_25%]",
  },
  {
    id: "studio-kitchen",
    desktopImg: "/images/hero-studio-kitchen.webp",
    mobileImg: "/images/hero-mobile-2-bath.webp",
    alt: "Showroom modular kitchen and serene modern bathroom space by Status Bath and Kitchen",
    eyebrow: "Experience Studio · Siliguri & North Bengal",
    headline: "Modular kitchens, engineered to last.",
    subtext: "Explore fluted islands, built-in appliances & German hardware serving all of Siliguri & North Bengal.",
    mobileCopy: {
      eyebrow: "Bath & Sanitaryware Concepts",
      headline: "Serene bath spaces, fitted cleanly.",
      subtext: "Toughened glass enclosures, stone vanities & concealed fixtures planned across North Bengal.",
    },
    objectPosition: "object-[50%_35%] md:object-[50%_20%]",
  },
  {
    id: "studio-bath",
    desktopImg: "/images/hero-studio-bath.webp",
    mobileImg: "/images/hero-mobile-3-windows.webp",
    alt: "Modern bath concepts and slim black sliding glass balcony doors by Status Bath and Kitchen",
    eyebrow: "Bath & Sanitaryware Concepts",
    headline: "Serene bath spaces, fitted cleanly.",
    subtext: "Toughened glass enclosures, stone vanities & concealed fixtures planned around your space.",
    mobileCopy: {
      eyebrow: "WAW System Aluminium & Glass Railings",
      headline: "Precision windows, installed by our team.",
      subtext: "Slim black sliding doors & frameless balcony railings fitted across Siliguri & North Bengal.",
    },
    objectPosition: "object-[50%_35%] md:object-[50%_20%]",
  },
  {
    id: "studio-windows",
    desktopImg: "/images/hero-studio-windows.webp",
    mobileImg: "/images/hero-mobile-4-showroom.webp",
    alt: "Status Bath and Kitchen Experience Studio serving Siliguri and North Bengal",
    eyebrow: "WAW System Aluminium & Glass Railings",
    headline: "Precision windows, installed by our team.",
    subtext: "Slim black sliding doors & frameless balcony railings fitted across Siliguri & North Bengal.",
    mobileCopy: {
      eyebrow: "Status Bath & Kitchen · Siliguri & North Bengal",
      headline: "Step inside our Experience Studio.",
      subtext: "Walk through full-size kitchens, wardrobes & bath displays serving all of North Bengal.",
    },
    objectPosition: "object-[50%_32%] md:object-[50%_20%]",
  },
  {
    id: "kitchens",
    desktopImg: "/images/hero-kitchen-couple.webp",
    mobileImg: "/images/hero-kitchen-couple-mobile.webp",
    alt: "Couple in a custom olive-green modular kitchen by Status Bath and Kitchen",
    eyebrow: "Status Bath & Kitchen · Siliguri & North Bengal",
    headline: "Kitchens designed around the way you cook.",
    subtext: "Custom modular kitchens, wardrobes & fitted spaces crafted across Siliguri & North Bengal.",
    objectPosition: "object-center",
  },
  {
    id: "windows",
    desktopImg: "/images/hero-windows-family.webp",
    mobileImg: "/images/hero-windows-family-mobile.webp",
    alt: "Family relaxing by sleek black sliding windows from Status Bath and Kitchen",
    eyebrow: "WAW System Aluminium & Ambiiance uPVC",
    headline: "Built for brighter, quieter homes.",
    subtext: "Weatherproof sliding windows, glass railings & insect screens fitted across North Bengal.",
    objectPosition: "object-[26%_center] md:object-center",
  },
];

function ResponsiveSlideText({
  mobile,
  desktop,
}: {
  mobile?: string;
  desktop: string;
}) {
  if (!mobile || mobile === desktop) {
    return <>{desktop}</>;
  }
  return (
    <>
      <span className="md:hidden">{mobile}</span>
      <span className="hidden md:inline">{desktop}</span>
    </>
  );
}

export default function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [currentSlide]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const activeSlide = slides[currentSlide];

  return (
    <section className="relative w-full h-[75svh] sm:h-screen min-h-[520px] max-h-[1080px] bg-stone-900 overflow-hidden">
      {/* Background Hero Picture */}
      <div className="absolute inset-0 w-full h-full">
        {slides.map((slide, idx) => (
          <div
            key={slide.id + idx}
            className={`absolute inset-0 w-full h-full transition-[opacity,transform] duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              idx === currentSlide
                ? "opacity-100 scale-100 z-10"
                : "opacity-0 scale-[1.04] z-0 pointer-events-none"
            }`}
          >
            <picture className="w-full h-full block">
              <source
                media="(max-width: 767px)"
                type={slide.mobileImg.endsWith(".webp") ? "image/webp" : undefined}
                srcSet={slide.mobileImg}
              />
              <source
                media="(min-width: 768px)"
                type={slide.desktopImg.endsWith(".webp") ? "image/webp" : undefined}
                srcSet={slide.desktopImg}
              />
              <img
                src={slide.desktopImg}
                alt={slide.alt}
                fetchPriority={idx === 0 ? "high" : "auto"}
                decoding="async"
                className={`w-full h-full object-cover ${slide.objectPosition}`}
              />
            </picture>
          </div>
        ))}
      </div>

      {/* Bottom Scrim for Legible Text & CTA Contrast */}
      <div className="absolute inset-x-0 bottom-0 h-72 sm:h-80 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-15 pointer-events-none" />

      {/* Bottom Bar: Editorial Text (Left) + Primary CTA (Right) */}
      <div className="absolute inset-x-0 bottom-12 sm:bottom-14 md:bottom-16 z-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-20 flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">
          <div key={activeSlide.id} className="max-w-md lg:max-w-lg space-y-1.5 text-white">
            <span className="sbk-hero-eyebrow text-[11px] sm:text-xs font-medium uppercase tracking-wider !text-white/85 block">
              <ResponsiveSlideText
                mobile={activeSlide.mobileCopy?.eyebrow}
                desktop={activeSlide.eyebrow}
              />
            </span>
            <h1 className="sbk-hero-title text-xl sm:text-3xl lg:text-[36px] font-medium !text-white leading-tight tracking-tight drop-shadow-sm">
              <ResponsiveSlideText
                mobile={activeSlide.mobileCopy?.headline}
                desktop={activeSlide.headline}
              />
            </h1>
            <p className="sbk-hero-subtext text-xs sm:text-sm !text-white/90 leading-relaxed font-normal max-w-md">
              <ResponsiveSlideText
                mobile={activeSlide.mobileCopy?.subtext}
                desktop={activeSlide.subtext}
              />
            </p>
          </div>

          <a
            href={siteBrand.phoneHref || "tel:+919832095793"}
            className="group self-start md:self-auto inline-flex items-center gap-2.5 px-7 sm:px-10 py-3 sm:py-3.5 bg-[#ff5247] hover:bg-[#e0453b] text-white font-medium text-xs sm:text-sm rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-95 transition-all duration-300 shrink-0"
          >
            <Phone className="w-4 h-4 transition-transform duration-300 group-hover:-rotate-12" />
            <span>Call {siteBrand.phone}</span>
          </a>
        </div>
      </div>

      {slides.length > 1 && (
        <div className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-2">
          <button
            type="button"
            onClick={nextSlide}
            className="w-8 sm:w-10 h-8 sm:h-10 rounded-full bg-black/25 hover:bg-black/55 hover:scale-110 active:scale-95 text-white flex items-center justify-center transition-all duration-200 cursor-pointer"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={prevSlide}
            className="w-8 sm:w-10 h-8 sm:h-10 rounded-full bg-black/25 hover:bg-black/55 hover:scale-110 active:scale-95 text-white flex items-center justify-center transition-all duration-200 cursor-pointer"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Slide Indicators with live auto-advance progress fill */}
      {slides.length > 1 && (
        <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`relative overflow-hidden transition-all duration-300 rounded-full cursor-pointer ${
                i === currentSlide
                  ? "w-9 h-1.5 bg-white/30"
                  : "w-2 h-2 bg-white/65 hover:bg-white hover:scale-110"
              }`}
              aria-label={`Slide ${i + 1}`}
            >
              {i === currentSlide && (
                <span
                  key={`progress-${currentSlide}`}
                  className="sbk-hero-progress absolute inset-0 rounded-full bg-[#ff5247]"
                />
              )}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
