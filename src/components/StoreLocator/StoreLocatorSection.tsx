"use client";

import React from "react";
import { MapPin } from "lucide-react";
import { siteBrand } from "@/data/statusData";
import { Reveal } from "@/components/UI/Reveal";

export default function StoreLocatorSection() {
  const mapsUrl =
    siteBrand.googleMapsUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${siteBrand.name}, ${siteBrand.address}`
    )}`;

  return (
    <section
      id="store-locator"
      className="status-store-locator relative overflow-hidden w-full scroll-mt-24"
    >
      <div className="group relative w-full min-h-[460px] sm:min-h-[520px] xl:aspect-[21/9] flex items-center overflow-hidden bg-stone-900">
        {/* Full-bleed edge-to-edge Experience Studio background image */}
        <picture className="absolute inset-0 w-full h-full">
          <source media="(max-width: 640px)" srcSet="/images/site/experience-studio-mobile.webp" />
          <source media="(min-width: 641px)" srcSet="/images/site/experience-studio.webp" />
          <img
            src="/images/site/experience-studio.webp"
            alt="Modular kitchen display at Status Bath and Kitchen Experience Studio in Siliguri"
            className="w-full h-full object-cover object-[50%_46%] transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
            loading="lazy"
          />
        </picture>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/10 via-black/15 to-black/35"
        />

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-10 lg:px-20 py-10 sm:py-14 flex items-center justify-end">
          {/* Overlaid Frosted Card on Right */}
          <Reveal
            variant="up"
            delay={140}
            className="status-glass-dark status-card w-full max-w-md rounded-xl bg-black/45 backdrop-blur-md border border-white/15 p-6 sm:p-10 text-white shadow-2xl"
          >
            <span className="text-[11px] sm:text-xs font-medium uppercase tracking-wider text-[#ff5d55] block mb-2">
              Serving Siliguri, North Bengal &amp; Sikkim
            </span>
            <h2 className="text-xl sm:text-2xl lg:text-[28px] font-medium !text-white tracking-tight">
              Visit our Experience Studio
            </h2>
            <p className="text-xs sm:text-sm text-white/90 mt-3 sm:mt-4 leading-relaxed font-normal">
              Explore modular kitchens, wardrobes, and System Aluminium and uPVC windows at our Sevoke Road studio. Our team visits, measures, and installs across all of Siliguri, Matigara, Bagdogra, Jalpaiguri, Darjeeling, Kalimpong, Kurseong, Cooch Behar &amp; Sikkim.
            </p>

            <div className="mt-6 sm:mt-8">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="status-btn-primary w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#ff5247] hover:bg-[#e0453b] text-white font-bold text-xs sm:text-sm shadow-lg cursor-pointer"
              >
                <span>Visit our store</span>
                <MapPin className="w-4 h-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
