"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  Search,
  Mic,
  Camera,
  X,
  MapPin,
  Menu,
  Phone,
  CalendarCheck,
  ArrowRight,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { siteBrand } from "@/data/statusData";
import { searchSite, SEARCH_TYPE_LABELS, POPULAR_SEARCHES } from "@/lib/search";

gsap.registerPlugin(useGSAP);

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Minimal typing for the browser Web Speech API (not in every TS DOM lib)
interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}
type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

interface NavbarProps {
  onMobileMenuToggle: () => void;
  onSearchSubmit?: (query: string) => void;
  forceSolid?: boolean;
}

export default function Navbar({
  onMobileMenuToggle,
  onSearchSubmit,
  forceSolid = false,
}: NavbarProps) {
  const pathname = usePathname();
  const { showToast, openConsultation } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const isHeaderSolid = forceSolid || isScrolled;
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  // Keeps the panel rendered until its closing animation has finished
  const [isSearchMounted, setIsSearchMounted] = useState(false);
  if (isSearchOpen && !isSearchMounted) setIsSearchMounted(true);
  const [isListening, setIsListening] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const searchRef = useRef<HTMLDivElement>(null);
  const searchButtonRef = useRef<HTMLButtonElement>(null);
  const searchPanelRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

  const liveResults = useMemo(() => searchSite(searchQuery, 8), [searchQuery]);
  const searchView = !searchQuery.trim() ? "popular" : liveResults.length > 0 ? "results" : "empty";

  // Search panel open/close + search/close icon swap.
  // Animates opacity rather than autoAlpha: visibility:hidden would drop the input's focus.
  useGSAP(
    () => {
      const panel = searchPanelRef.current;
      if (!panel) return;
      const reduce = prefersReducedMotion();

      gsap.to("[data-search-icon='open']", {
        opacity: isSearchOpen ? 0 : 1,
        rotate: isSearchOpen ? 90 : 0,
        scale: isSearchOpen ? 0.4 : 1,
        duration: reduce ? 0 : 0.35,
        ease: "power3.out",
        overwrite: true,
      });
      gsap.to("[data-search-icon='close']", {
        opacity: isSearchOpen ? 1 : 0,
        rotate: isSearchOpen ? 0 : -90,
        scale: isSearchOpen ? 1 : 0.4,
        duration: reduce ? 0 : 0.35,
        ease: "power3.out",
        overwrite: true,
      });

      if (isSearchOpen) {
        searchInputRef.current?.focus({ preventScroll: true });
        gsap.fromTo(
          panel,
          { opacity: 0, y: -14, scale: 0.94, transformOrigin: "top right" },
          { opacity: 1, y: 0, scale: 1, duration: reduce ? 0 : 0.5, ease: "expo.out", overwrite: true }
        );
      } else {
        gsap.to(panel, {
          opacity: 0,
          y: -10,
          scale: 0.96,
          duration: reduce ? 0 : 0.2,
          ease: "power2.in",
          overwrite: true,
          onComplete: () => setIsSearchMounted(false),
        });
      }
    },
    { dependencies: [isSearchOpen], scope: searchRef }
  );

  // Stagger the chips in when the panel opens or its view changes. The results list animates as
  // one block, because its rows reorder while typing and would be caught mid-stagger.
  useGSAP(
    () => {
      if (!isSearchOpen || !searchPanelRef.current || prefersReducedMotion()) return;
      const items = gsap.utils.toArray<HTMLElement>("[data-search-item]", searchPanelRef.current);
      if (!items.length) return;
      gsap.fromTo(
        items,
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          ease: "power3.out",
          stagger: 0.03,
          overwrite: true,
          clearProps: "opacity,transform",
        }
      );
    },
    { dependencies: [isSearchOpen, searchView], scope: searchRef }
  );

  // Scroll detection for sticky header & transparent hero overlay
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close search dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Stop any running voice recognition when the component unmounts
  useEffect(() => () => recognitionRef.current?.stop(), []);

  const goToSearch = (term: string) => {
    const q = term.trim();
    if (!q) return;
    setIsSearchOpen(false);
    setActiveIndex(-1);
    if (onSearchSubmit) {
      onSearchSubmit(q);
    } else {
      router.push(`/search?q=${encodeURIComponent(q)}`);
    }
  };

  const goToResult = (href: string) => {
    setIsSearchOpen(false);
    setActiveIndex(-1);
    setSearchQuery("");
    router.push(href);
  };

  const handleVoiceSearch = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      return;
    }
    const w = window as unknown as {
      SpeechRecognition?: SpeechRecognitionCtor;
      webkitSpeechRecognition?: SpeechRecognitionCtor;
    };
    const Recognition = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!Recognition) {
      showToast("Voice search isn't supported in this browser. Please type your search instead.");
      return;
    }

    const recognition = new Recognition();
    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript?.trim() ?? "";
      if (transcript) {
        setSearchQuery(transcript);
        showToast(`Searching for "${transcript}"`);
        goToSearch(transcript);
      }
    };
    recognition.onerror = (event) => {
      if (event.error === "not-allowed" || event.error === "service-not-allowed") {
        showToast("Microphone access was blocked. Allow it in your browser to use voice search.");
      } else if (event.error === "no-speech") {
        showToast("Didn't catch that. Please try again.");
      } else if (event.error !== "aborted") {
        showToast("Voice search failed. Please type your search instead.");
      }
    };
    recognition.onend = () => {
      setIsListening(false);
      recognitionRef.current = null;
    };

    recognitionRef.current = recognition;
    setIsListening(true);
    showToast("Listening... say what you're looking for");
    recognition.start();
  };

  const handleCameraSearch = () => {
    showToast("Visual search is coming soon. Share a photo with us during your consultation instead!");
  };

  const handleSearchFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeIndex >= 0 && liveResults[activeIndex]) {
      goToResult(liveResults[activeIndex].href);
    } else {
      goToSearch(searchQuery);
    }
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (liveResults.length ? (i + 1) % liveResults.length : -1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => (liveResults.length ? (i <= 0 ? liveResults.length - 1 : i - 1) : -1));
    } else if (e.key === "Escape") {
      setIsSearchOpen(false);
      searchButtonRef.current?.focus();
      setActiveIndex(-1);
    }
  };

  return (
    <header
      className={`status-navbar fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isHeaderSolid
          ? "bg-white text-gray-900 shadow-md border-b border-gray-100"
          : "bg-gradient-to-b from-black/70 via-black/30 to-transparent text-white"
      }`}
    >
      {/* 1. TOP UTILITY BAR (Hidden on mobile; hides cleanly on scroll) */}
      <div
        aria-hidden={isScrolled}
        className={`hidden sm:block w-full text-xs overflow-hidden transition-[max-height,opacity,border-color] duration-300 ease-out border-b ${
          isScrolled
            ? "max-h-0 opacity-0 border-transparent pointer-events-none"
            : isHeaderSolid
              ? "max-h-10 opacity-100 border-gray-100/80 bg-gray-50/80 text-gray-700"
              : "max-h-10 opacity-100 border-white/10 text-white/90"
        }`}
      >
        <div className="status-container max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-20 h-8 sm:h-9 flex items-center justify-between">
          {/* Left: Studio Call Numbers */}
          <div className="flex items-center space-x-2.5 font-medium">
            <a
              href={siteBrand.phoneHref || "tel:+919832095793"}
              className={`flex items-center space-x-1.5 transition-colors ${
                isHeaderSolid ? "text-gray-700 hover:text-[#ff5d55]" : "text-white hover:text-white/90"
              }`}
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{siteBrand.phone}</span>
            </a>
            <span aria-hidden="true" className="hidden md:inline opacity-45">/</span>
            <a
              href={siteBrand.secondaryPhoneHref || "tel:+918945526470"}
              className={`hidden md:inline-flex items-center transition-colors ${
                isHeaderSolid ? "text-gray-700 hover:text-[#ff5d55]" : "text-white hover:text-white/90"
              }`}
            >
              <span>{siteBrand.secondaryPhone}</span>
            </a>
          </div>

          {/* Right Utility Links */}
          <div className="flex items-center space-x-4 sm:space-x-6 text-[11px] sm:text-xs">
            <button
              type="button"
              onClick={() => openConsultation("Design Consultation")}
              className={`hidden sm:flex items-center space-x-1.5 transition-colors cursor-pointer ${
                isHeaderSolid ? "text-gray-600 hover:text-[#ff5d55]" : "text-white/85 hover:text-white"
              }`}
            >
              <CalendarCheck className="w-3.5 h-3.5" />
              <span>Book a consultation</span>
            </button>
            <Link
              href="/contact"
              className={`flex items-center space-x-1.5 transition-colors ${
                isHeaderSolid ? "text-gray-600 hover:text-[#ff5d55]" : "text-white/85 hover:text-white"
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>Visit our studio</span>
            </Link>
            <Link
              href="/contact"
              className={`hidden md:flex items-center space-x-1.5 transition-colors ${
                isHeaderSolid ? "text-gray-600 hover:text-[#ff5d55]" : "text-white/85 hover:text-white"
              }`}
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Contact us</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 2. MAIN LOGO & ACTIONS BAR */}
      <div
        className={`max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-20 transition-[padding] duration-300 ${
          isScrolled ? "pt-2.5 sm:pt-3 pb-2" : "pt-4 sm:pt-5 pb-2.5 sm:pb-3"
        }`}
      >
        <div className="flex items-center justify-between relative">
          {/* Mobile Menu Icon (Mobile Only) */}
          <div className="flex items-center">
            <button
              onClick={onMobileMenuToggle}
              className={`lg:hidden p-1.5 rounded-md transition-colors ${
                isHeaderSolid ? "text-gray-800 hover:text-[#ff5d55]" : "text-white"
              }`}
              aria-label="Toggle Navigation"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>

          {/* BRAND LOGO (Centered) */}
          <div className="lg:absolute lg:left-1/2 lg:-translate-x-1/2 flex items-center justify-center">
            <Link href="/" className="block">
              <div className="relative w-28 sm:w-52 h-10 sm:h-12">
                <Image
                  src="/images/status-kw-logo-orange.webp"
                  alt={siteBrand.name}
                  fill
                  sizes="(max-width: 640px) 160px, 208px"
                  className="object-contain"
                  priority
                />
              </div>
            </Link>
          </div>

          {/* RIGHT ACTION ICONS */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            {/* Search Icon Trigger */}
            <div className="relative" ref={searchRef}>
              <button
                ref={searchButtonRef}
                type="button"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                aria-expanded={isSearchOpen}
                className={`p-2 rounded-full transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer ${
                  isHeaderSolid
                    ? "text-gray-700 hover:text-[#ff5d55] hover:bg-gray-100"
                    : "text-white hover:text-white hover:bg-white/15"
                }`}
                aria-label={isSearchOpen ? "Close Search" : "Open Search"}
              >
                <span className="relative block w-5 h-5">
                  <span data-search-icon="open" className="absolute inset-0">
                    <Search className="w-5 h-5" />
                  </span>
                  <span data-search-icon="close" className="absolute inset-0 opacity-0">
                    <X className="w-5 h-5" />
                  </span>
                </span>
              </button>

              {/* Expandable Search Overlay / Modal */}
              {isSearchMounted && (
                <div
                  ref={searchPanelRef}
                  className={`fixed inset-x-3 top-20 sm:absolute sm:inset-auto sm:right-0 sm:top-full sm:mt-2 w-auto sm:w-[480px] bg-white text-gray-900 rounded-2xl shadow-2xl border border-gray-100 p-4 z-50 ${
                    isSearchOpen ? "" : "pointer-events-none"
                  }`}
                >
                  <form onSubmit={handleSearchFormSubmit} className="relative w-full">
                    <div className="relative flex items-center">
                      <input
                        ref={searchInputRef}
                        type="search"
                        enterKeyHint="search"
                        value={searchQuery}
                        onChange={(e) => {
                          setSearchQuery(e.target.value);
                          setActiveIndex(-1);
                        }}
                        onKeyDown={handleSearchKeyDown}
                        role="combobox"
                        aria-expanded={liveResults.length > 0}
                        aria-controls="navbar-search-results"
                        aria-activedescendant={activeIndex >= 0 ? `navbar-search-${activeIndex}` : undefined}
                        aria-label="Search the site"
                        placeholder="What are you looking for? (e.g. Kitchens, Wardrobes, Windows...)"
                        className="w-full bg-gray-50 text-gray-900 text-sm pl-10 pr-20 py-2.5 rounded-full border border-gray-200 focus:border-[#ff5d55] focus:bg-white focus:outline-hidden [&::-webkit-search-cancel-button]:hidden"
                      />
                      <Search className="w-4 h-4 text-gray-400 absolute left-3.5 pointer-events-none" />

                      <div className="absolute right-2 flex items-center gap-1">
                        {searchQuery && (
                          <button
                            type="button"
                            onClick={() => {
                              setSearchQuery("");
                              setActiveIndex(-1);
                            }}
                            aria-label="Clear search"
                            className="p-1 text-gray-400 hover:text-gray-600 rounded-full"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={handleVoiceSearch}
                          title={isListening ? "Stop listening" : "Voice Search"}
                          aria-label={isListening ? "Stop listening" : "Voice Search"}
                          className={`p-1.5 rounded-full ${
                            isListening
                              ? "text-white bg-[#ff5d55] animate-pulse"
                              : "text-gray-500 hover:text-[#ff5d55]"
                          }`}
                        >
                          <Mic className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={handleCameraSearch}
                          title="Visual Image Search"
                          aria-label="Visual Image Search"
                          className="p-1.5 text-gray-500 hover:text-[#ff5d55] rounded-full"
                        >
                          <Camera className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </form>

                  {searchQuery.trim() ? (
                    /* Live results */
                    <div className="mt-3">
                      {liveResults.length > 0 ? (
                        <>
                          <ul
                            id="navbar-search-results"
                            data-search-item
                            role="listbox"
                            className="max-h-[55vh] overflow-y-auto -mx-1"
                          >
                            {liveResults.map((r, i) => (
                              <li
                                key={r.id}
                                id={`navbar-search-${i}`}
                                role="option"
                                aria-selected={i === activeIndex}
                              >
                                <Link
                                  href={r.href}
                                  onClick={() => {
                                    setIsSearchOpen(false);
                                    setActiveIndex(-1);
                                    setSearchQuery("");
                                  }}
                                  onMouseEnter={() => setActiveIndex(i)}
                                  className={`flex items-center gap-3 px-2 py-2 rounded-xl transition-colors ${
                                    i === activeIndex ? "bg-red-50" : "hover:bg-gray-50"
                                  }`}
                                >
                                  <div className="relative w-11 h-11 shrink-0 rounded-lg overflow-hidden bg-gray-100">
                                    {r.image ? (
                                      <Image src={r.image} alt="" fill sizes="44px" className="object-cover" />
                                    ) : (
                                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                                        <ArrowRight className="w-4 h-4" />
                                      </div>
                                    )}
                                  </div>
                                  <div className="min-w-0 flex-1">
                                    <div className="text-sm font-medium text-gray-900 truncate">{r.title}</div>
                                    <div className="text-xs text-gray-500 truncate">{r.subtitle}</div>
                                  </div>
                                  <span className="hidden sm:inline text-[10px] font-semibold uppercase tracking-wider text-gray-400 shrink-0">
                                    {SEARCH_TYPE_LABELS[r.type]}
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                          <button
                            type="button"
                            onClick={() => goToSearch(searchQuery)}
                            className="mt-2 w-full flex items-center justify-center gap-1.5 text-sm font-medium text-[#ff5d55] hover:bg-red-50 rounded-xl py-2 transition-colors cursor-pointer"
                          >
                            See all results for &ldquo;{searchQuery.trim()}&rdquo;
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </>
                      ) : (
                        <div className="py-4 text-center">
                          <p className="text-sm text-gray-600">
                            No matches for <strong>&ldquo;{searchQuery.trim()}&rdquo;</strong>
                          </p>
                          <p className="text-xs text-gray-400 mt-1">Try a broader word, or pick a popular search below.</p>
                          <div className="flex flex-wrap justify-center gap-1.5 mt-3">
                            {POPULAR_SEARCHES.slice(0, 4).map((term) => (
                              <button
                                key={term}
                                data-search-item
                                type="button"
                                onClick={() => goToSearch(term)}
                                className="px-3 py-1 bg-gray-100 hover:bg-red-50 hover:text-[#ff5d55] text-xs text-gray-700 rounded-full transition-colors capitalize cursor-pointer"
                              >
                                {term}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    /* Popular search chips */
                    <div className="mt-4">
                      <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-2">
                        Popular Searches
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {POPULAR_SEARCHES.map((term) => (
                          <button
                            key={term}
                            data-search-item
                            type="button"
                            onClick={() => {
                              setSearchQuery(term);
                              goToSearch(term);
                            }}
                            className="px-3 py-1 bg-gray-100 hover:bg-red-50 hover:text-[#ff5d55] hover:border-red-200 text-xs text-gray-700 rounded-full border border-transparent transition-colors capitalize cursor-pointer"
                          >
                            {term}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 3. CATEGORIES NAVIGATION BAR (Submenu) */}
      <div
        className={`hidden lg:block w-full border-t transition-colors ${
          isHeaderSolid ? "border-gray-100" : "border-white/15"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-20">
          <ul className="flex items-center justify-center space-x-6 xl:space-x-8 text-[13px] font-medium py-2.5 whitespace-nowrap">
            <li className="relative">
              <Link
                href="/"
                data-active={pathname === "/" ? "true" : "false"}
                className={`sbk-nav-link transition-colors py-1 cursor-pointer ${
                  pathname === "/"
                    ? isHeaderSolid
                      ? "text-[#ff5d55] font-semibold"
                      : "text-white font-semibold"
                    : isHeaderSolid
                      ? "text-gray-800 hover:text-[#ff5d55]"
                      : "text-white/90 hover:text-white"
                }`}
              >
                Home
              </Link>
            </li>
            <li className="relative">
              <Link
                href="/products"
                data-active={pathname === "/products" || pathname === "/all-products" ? "true" : "false"}
                className={`sbk-nav-link transition-colors py-1 cursor-pointer ${
                  pathname === "/products" || pathname === "/all-products"
                    ? isHeaderSolid
                      ? "text-[#ff5d55] font-semibold"
                      : "text-white font-semibold"
                    : isHeaderSolid
                      ? "text-gray-800 hover:text-[#ff5d55]"
                      : "text-white/90 hover:text-white"
                }`}
              >
                All Products
              </Link>
            </li>
            <li className="relative">
              <Link
                href="/gallery"
                data-active={pathname === "/gallery" ? "true" : "false"}
                className={`sbk-nav-link transition-colors py-1 cursor-pointer ${
                  pathname === "/gallery"
                    ? isHeaderSolid
                      ? "text-[#ff5d55] font-semibold"
                      : "text-white font-semibold"
                    : isHeaderSolid
                      ? "text-gray-800 hover:text-[#ff5d55]"
                      : "text-white/90 hover:text-white"
                }`}
              >
                Gallery
              </Link>
            </li>
            <li className="relative">
              <Link
                href="/about"
                data-active={pathname === "/about" || pathname === "/about-us" ? "true" : "false"}
                className={`sbk-nav-link transition-colors py-1 cursor-pointer ${
                  pathname === "/about" || pathname === "/about-us"
                    ? isHeaderSolid
                      ? "text-[#ff5d55] font-semibold"
                      : "text-white font-semibold"
                    : isHeaderSolid
                      ? "text-gray-800 hover:text-[#ff5d55]"
                      : "text-white/90 hover:text-white"
                }`}
              >
                About
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
