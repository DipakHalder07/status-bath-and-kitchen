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
    <section id="store-locator" className="status-section status-store-locator relative overflow-hidden w-full sbk-surface-sand border-y border-[#e7dfd5] py-12 sm:py-16 lg:py-[76px]">
      {/* Subtle architectural dots & ambient highlight behind the studio showcase */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 sbk-pattern-dots opacity-55" />
      <div aria-hidden="true" className="pointer-events-none absolute top-1/2 -right-20 -translate-y-1/2 w-[420px] h-[420px] rounded-full bg-[#ff5d55]/[0.06] blur-3xl" />

      <div className="status-container relative z-10 max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-20">
        {/* Aspect ratio only on xl: below that, min-h + aspect-ratio widens the box past the screen */}
        <Reveal variant="scale">
          <div className="group relative rounded-md sm:rounded-lg overflow-hidden shadow-sm min-h-[440px] xl:aspect-[21/9] flex items-center justify-end p-6 sm:p-12 lg:p-16">
            {/* Background Image */}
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

            {/* Overlaid Frosted Card on Right */}
            <Reveal
              variant="up"
              delay={140}
              className="status-glass-dark status-card relative z-10 w-full max-w-md rounded-xl bg-black/45 backdrop-blur-md border border-white/15 p-6 sm:p-10 text-white shadow-2xl"
            >
              <span className="text-[11px] sm:text-xs font-medium uppercase tracking-wider text-[#ff5d55] block mb-2">
                Serving Full Siliguri &amp; North Bengal
              </span>
              <h2 className="text-xl sm:text-2xl lg:text-[28px] font-medium !text-white tracking-tight">
                Visit our Experience Studio
              </h2>
              <p className="text-xs sm:text-sm text-white/90 mt-3 sm:mt-4 leading-relaxed font-normal">
                Explore modular kitchens, wardrobes, and System Aluminium and uPVC windows at our Sevoke Road studio. Our team visits, measures, and installs across all of Siliguri, Matigara, Bagdogra, Jalpaiguri, Darjeeling, Kalimpong, Kurseong &amp; Cooch Behar.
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
        </Reveal>
      </div>
    </section>
  );
}
