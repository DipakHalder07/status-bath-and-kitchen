"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Clock, Check, ExternalLink } from "lucide-react";
import Navbar from "@/components/Header/Navbar";
import MobileDrawer from "@/components/Header/MobileDrawer";
import Footer from "@/components/Footer/Footer";
import ConsultationModal from "@/components/Modals/ConsultationModal";
import Toast from "@/components/UI/Toast";
import BrandsSection from "@/components/Brands/BrandsSection";
import CareServices from "@/components/Services/CareServices";
import { useCart } from "@/context/CartContext";
import { siteBrand } from "@/data/statusData";
import { Reveal } from "@/components/UI/Reveal";
import { AnimatedCounter } from "@/components/UI/AnimatedCounter";

const highlights = [
  { value: "20+", countTo: 20, suffix: "+", label: "Years across Siliguri, North Bengal & Sikkim" },
  { value: "3000+", countTo: 3000, suffix: "+", label: "Homes completed" },
  { value: "One team", label: "From design to installation" },
  { value: "After-sale service", label: "Dedicated post-installation support" },
];

const solutionAreas = [
  { name: "Modular Kitchens", href: "/products?category=Modular%20Kitchens" },
  { name: "WAW System Aluminium Windows", href: "/products?category=WAW%20System%20Aluminium%20Windows" },
  { name: "Ambiiance uPVC Windows", href: "/products?category=Ambiiance%20uPVC%20Windows" },
  { name: "Wardrobes", href: "/products?category=Wardrobes" },
  { name: "Glass Railings", href: "/products?category=Glass%20Railings" },
  { name: "Appliances", href: "/products?category=Appliances" },
  { name: "Insect Blinds", href: "/products?category=Insect%20Blinds" },
];

const pillars = [
  {
    title: "One team, start to finish",
    description:
      "Site measurement, 3D layout planning, material selection, and final installation are handled by our own trained team — giving you a single point of accountability.",
  },
  {
    title: "German & Austrian hardware",
    description:
      "We build with moisture-resistant Greenply boards, certified soft-close fittings from Hafele, precision thermal & acoustic window profiles, and appliances from Bosch.",
  },
  {
    title: "Built for Siliguri, North Bengal & Sikkim",
    description:
      "Every cabinet, facade profile, toughened glass railing, and pleated insect screen is selected to handle mountain mist, monsoon humidity, dust, and everyday family use.",
  },
];

export default function AboutPage() {
  const { openConsultation } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const mapsUrl =
    siteBrand.googleMapsUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${siteBrand.name}, ${siteBrand.address}`
    )}`;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#4a4541] font-sans">
      {/* Top Header */}
      <Navbar forceSolid={true} onMobileMenuToggle={() => setIsMobileMenuOpen(true)} />

      <MobileDrawer isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />

      <main className="flex-1 w-full pt-28 sm:pt-36">
        {/* 1. BREADCRUMBS */}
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
              <li className="font-medium text-[#4a4541]">About Us</li>
            </ol>
          </nav>
        </div>

        {/* 2. HERO BANNER */}
        <div className="w-full relative h-[280px] sm:h-[400px] lg:h-[460px] overflow-hidden mb-12 sm:mb-16">
          <Image
            src="/images/hero-kitchen-couple.webp"
            alt="Custom olive modular kitchen designed by Status Bath & Kitchen in Siliguri"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/15" />

          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-20 h-full relative flex items-end pb-8 sm:pb-14">
            <div className="max-w-2xl space-y-2">
              <span className="sbk-hero-eyebrow text-xs font-medium text-[#ff5d55] uppercase tracking-wider block">
                About Status
              </span>
              <h1 className="sbk-hero-title text-2xl sm:text-4xl lg:text-[44px] font-medium leading-[1.15] !text-white tracking-tight">
                Siliguri, North Bengal &amp; Sikkim&apos;s trusted name in modern homes for over 20 years
              </h1>
            </div>
          </div>
        </div>

        {/* 3. OUR STORY + HIGHLIGHTS STATS */}
        <section className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-20 pb-14 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            <Reveal variant="up" className="lg:col-span-6 space-y-4">
              <span className="text-xs font-medium text-[#ff5d55] uppercase tracking-wider block">
                Who we are
              </span>
              <h2 className="text-2xl sm:text-3xl font-medium text-[#332f2c] tracking-tight leading-snug">
                Crafted for your home, fitted by our own team
              </h2>
              <p className="text-sm sm:text-[15px] text-[#76716d] leading-relaxed">
                Status Bath &amp; Kitchen has been designing and fitting homes across full Siliguri,
                North Bengal, and Sikkim for more than two decades. One team handles your modular
                kitchen, wardrobes, and System Aluminium and uPVC windows. We measure your site and
                design to your space and lifestyle.
              </p>
              <p className="text-sm sm:text-[15px] text-[#76716d] leading-relaxed">
                We continue to lead the way in innovation — our products match the highest quality
                standards to bring modern aesthetics and smart functionality together for families
                across Siliguri, North Bengal, and Sikkim.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => openConsultation("Studio Consultation")}
                  className="status-btn-primary px-6 py-2.5 text-xs sm:text-sm"
                >
                  Book a consultation
                </button>
                <Link
                  href="/products"
                  className="group status-btn-outline px-6 py-2.5 text-xs sm:text-sm gap-2"
                >
                  <span>Explore collections</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>

            <Reveal
              variant="scale"
              delay={120}
              className="lg:col-span-6 relative aspect-[16/10] rounded-md overflow-hidden bg-stone-100 shadow-xs group"
            >
              <Image
                src="/images/site/look-living.jpg"
                alt="Architectural living space with slim-frame System Aluminium windows and sliding glass doors"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </Reveal>
          </div>

          {/* 4-Item Highlights Strip */}
          <div className="mt-12 pt-8 border-t border-[#dcd7d0] grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {highlights.map((item, idx) => (
              <Reveal key={item.label} variant="up" delay={idx * 75} className="space-y-1">
                <div className="text-2xl sm:text-3xl font-medium text-[#ff5d55] tracking-tight">
                  {item.countTo !== undefined ? (
                    <AnimatedCounter target={item.countTo} suffix={item.suffix} />
                  ) : (
                    item.value
                  )}
                </div>
                <div className="text-xs sm:text-sm text-[#4a4541] font-medium">
                  {item.label}
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 4. WHAT WE SPECIALIZE IN */}
        <section className="relative overflow-hidden py-14 sm:py-16 sbk-surface-sand border-y border-stone-200/70">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 sbk-pattern-grid opacity-75" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 left-10 w-[400px] h-[300px] rounded-full bg-white/50 blur-3xl" />

          <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-20 space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {pillars.map((pillar, idx) => (
                <Reveal key={pillar.title} variant="up" delay={idx * 90}>
                  <div className="status-card status-card-hover h-full p-6 bg-white border border-[#e6e0d8] rounded-md space-y-2">
                    <h3 className="text-lg font-medium text-[#332f2c]">{pillar.title}</h3>
                    <p className="text-xs sm:text-sm text-[#76716d] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* 7 Complete Home Categories */}
            <Reveal variant="up" delay={120} className="pt-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                <h3 className="text-lg sm:text-xl font-medium text-[#332f2c]">
                  Complete solutions under one roof
                </h3>
                <span className="text-xs text-[#76716d]">
                  Custom measured &amp; planned in-studio — not sold online
                </span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {solutionAreas.map((area) => (
                  <Link
                    key={area.name}
                    href={area.href}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#dcd7d0] hover:border-[#ff5d55] hover:-translate-y-0.5 text-xs sm:text-sm text-[#4a4541] hover:text-[#ff5d55] transition-all duration-200"
                  >
                    <Check className="w-3.5 h-3.5 text-[#ff5d55]" />
                    <span>{area.name}</span>
                  </Link>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* 5. HOW IT WORKS (4-STEP PROCESS) */}
        <CareServices />

        {/* 6. AUTHORIZED PARTNER BRANDS */}
        <BrandsSection />

        {/* 7. SILIGURI EXPERIENCE STUDIO */}
        <section className="py-14 sm:py-20 bg-white">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-20">
            <Reveal variant="scale">
              <div className="group grid grid-cols-1 lg:grid-cols-12 rounded-xl overflow-hidden border border-[#dcd7d0] bg-[#fbf7f4]">
                <div className="lg:col-span-6 relative min-h-[280px] sm:min-h-[340px] overflow-hidden">
                  <Image
                    src="/images/gallery/kitchen-03.webp"
                    alt="Modular kitchen display with illuminated STATUS sign at Status Bath and Kitchen Experience Studio in Siliguri"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-[50%_38%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>

              <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-center space-y-5">
                <div className="space-y-2">
                  <span className="text-xs font-medium text-[#ff5d55] uppercase tracking-wider block">
                    Serving Siliguri, North Bengal &amp; Sikkim
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-medium text-[#332f2c] tracking-tight">
                    Visit our Experience Studio
                  </h2>
                  <p className="text-xs sm:text-sm text-[#76716d] leading-relaxed">
                    See our modular kitchens, wardrobes, and System Aluminium and uPVC windows in person at
                    Sevoke Road. Our team visits, measures, and installs across all of Siliguri,
                    Matigara, Bagdogra, Jalpaiguri, Darjeeling, Kalimpong, Kurseong, Cooch Behar &amp; Sikkim.
                  </p>
                </div>

                <div className="space-y-2.5 text-xs sm:text-sm text-[#4a4541] pt-2 border-t border-[#dcd7d0]">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#ff5d55] shrink-0 mt-0.5" />
                    <span>{siteBrand.address}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-[#ff5d55] shrink-0" />
                    <span>{siteBrand.hours}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="status-btn-dark px-6 py-2.5 text-xs sm:text-sm gap-2"
                  >
                    <span>Get directions</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <Link
                    href="/contact"
                    className="status-btn-outline px-6 py-2.5 text-xs sm:text-sm bg-white"
                  >
                    Contact us
                  </Link>
                </div>
              </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* Global Modals & Drawers */}
      <ConsultationModal />
      <Toast />

      {/* Footer */}
      <Footer />
    </div>
  );
}
