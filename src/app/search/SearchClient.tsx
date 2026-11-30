"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, X, ArrowRight, SearchX } from "lucide-react";
import Navbar from "@/components/Header/Navbar";
import MobileDrawer from "@/components/Header/MobileDrawer";
import Footer from "@/components/Footer/Footer";
import ConsultationModal from "@/components/Modals/ConsultationModal";
import Toast from "@/components/UI/Toast";
import { useCart } from "@/context/CartContext";
import {
  searchSite,
  groupResults,
  SEARCH_TYPE_LABELS,
  POPULAR_SEARCHES,
  SearchResultType,
} from "@/lib/search";

type FilterType = "all" | SearchResultType;

export default function SearchClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const { openConsultation } = useCart();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [input, setInput] = useState(query);
  const [prevQuery, setPrevQuery] = useState(query);
  const [filter, setFilter] = useState<FilterType>("all");

  // Keep the input and filter in sync when the URL query changes (e.g. searching again from the navbar)
  if (query !== prevQuery) {
    setPrevQuery(query);
    setInput(query);
    setFilter("all");
  }

  const results = useMemo(() => searchSite(query, 200), [query]);
  const groups = useMemo(() => groupResults(results), [results]);
  const visibleGroups = filter === "all" ? groups : groups.filter((g) => g.type === filter);

  const submit = (term: string) => {
    const q = term.trim();
    router.push(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#4a4541] font-sans">
      <Navbar forceSolid={true} onMobileMenuToggle={() => setIsMobileMenuOpen(true)} />
      <MobileDrawer isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />

      <main className="flex-1 w-full pt-28 sm:pt-36 pb-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-20">
          {/* Breadcrumbs */}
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
              <li className="font-medium text-[#4a4541]">Search</li>
            </ol>
          </nav>

          {/* Header + search box */}
          <div className="mb-8 max-w-3xl">
            <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#4a4541]">
              {query ? (
                <>
                  Results for <span className="text-[#ff5d55]">&ldquo;{query}&rdquo;</span>
                </>
              ) : (
                "Search Status Bath and Kitchen"
              )}
            </h1>
            {query && (
              <p className="mt-2 text-[15px] text-[#76716d]">
                {results.length} {results.length === 1 ? "match" : "matches"} across products, solutions, guides and
                pages
              </p>
            )}

            <form
              role="search"
              onSubmit={(e) => {
                e.preventDefault();
                submit(input);
              }}
              className="mt-6 relative"
            >
              <input
                type="search"
                enterKeyHint="search"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Search kitchens, wardrobes, windows, railings..."
                aria-label="Search the site"
                autoFocus={!query}
                className="w-full bg-[#fbf7f4] text-base sm:text-sm pl-11 pr-28 py-3.5 rounded-full border border-[#dcd7d0] focus:border-[#ff5d55] focus:bg-white focus:outline-hidden text-[#4a4541] transition-colors"
              />
              <Search className="w-4 h-4 text-[#76716d] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <div className="absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center gap-1">
                {input && (
                  <button
                    type="button"
                    onClick={() => setInput("")}
                    aria-label="Clear search"
                    className="p-1.5 text-[#76716d] hover:text-[#4a4541] rounded-full cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="submit"
                  className="px-4 py-2 rounded-full bg-[#ff5d55] text-white text-sm font-medium hover:bg-[#e94e47] transition-colors cursor-pointer"
                >
                  Search
                </button>
              </div>
            </form>
          </div>

          {/* Type filter pills */}
          {groups.length > 1 && (
            <div className="mb-10 overflow-x-auto no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0">
              <div className="inline-flex border border-[#dcd7d0] bg-white divide-x divide-[#dcd7d0]">
                {(["all", ...groups.map((g) => g.type)] as FilterType[]).map((type) => {
                  const isActive = filter === type;
                  const count =
                    type === "all" ? results.length : groups.find((g) => g.type === type)?.items.length ?? 0;
                  return (
                    <button
                      key={type}
                      onClick={() => setFilter(type)}
                      className={`relative px-5 py-3 text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        isActive
                          ? "bg-[#f5f0ea] text-[#4a4541] font-semibold"
                          : "bg-white text-[#76716d] hover:bg-[#faf8f5] hover:text-[#4a4541]"
                      }`}
                    >
                      {type === "all" ? "All" : SEARCH_TYPE_LABELS[type]}{" "}
                      <span className="text-[#a29d98] font-normal">({count})</span>
                      <span
                        className={`absolute bottom-0 left-0 right-0 h-0.5 bg-[#ff5d55] origin-left transition-transform duration-300 ${
                          isActive ? "scale-x-100" : "scale-x-0"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Results */}
          {query && results.length > 0 && (
            <div className="space-y-14">
              {visibleGroups.map((group) => (
                <section key={group.type}>
                  <h2 className="text-lg font-semibold text-[#4a4541] mb-5 flex items-baseline gap-2">
                    {SEARCH_TYPE_LABELS[group.type]}
                    <span className="text-sm font-normal text-[#a29d98]">{group.items.length}</span>
                  </h2>
                  <ul
                    className={
                      group.type === "page"
                        ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                        : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                    }
                  >
                    {group.items.map((r) =>
                      r.image ? (
                        <li key={r.id}>
                          <Link href={r.href} className="group block">
                            <div className="relative aspect-[4/3] overflow-hidden bg-[#f5f0ea]">
                              <Image
                                src={r.image}
                                alt={r.title}
                                fill
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                            </div>
                            <div className="pt-3">
                              <div className="text-[11px] uppercase tracking-wider text-[#a29d98] mb-1 truncate">
                                {r.subtitle}
                              </div>
                              <div className="text-[15px] font-medium text-[#4a4541] group-hover:text-[#ff5d55] transition-colors line-clamp-2">
                                {r.title}
                              </div>
                            </div>
                          </Link>
                        </li>
                      ) : (
                        <li key={r.id}>
                          <Link
                            href={r.href}
                            className="group flex items-center justify-between gap-4 border border-[#dcd7d0] px-5 py-4 hover:border-[#ff5d55] transition-colors"
                          >
                            <div className="min-w-0">
                              <div className="text-[15px] font-medium text-[#4a4541] group-hover:text-[#ff5d55] transition-colors">
                                {r.title}
                              </div>
                              <div className="text-sm text-[#76716d] truncate">{r.subtitle}</div>
                            </div>
                            <ArrowRight className="w-4 h-4 text-[#76716d] group-hover:text-[#ff5d55] shrink-0" />
                          </Link>
                        </li>
                      )
                    )}
                  </ul>
                </section>
              ))}
            </div>
          )}

          {/* No results */}
          {query && results.length === 0 && (
            <div className="py-16 text-center max-w-xl mx-auto">
              <SearchX className="w-10 h-10 text-[#dcd7d0] mx-auto mb-4" />
              <h2 className="text-xl font-medium text-[#4a4541]">No matches for &ldquo;{query}&rdquo;</h2>
              <p className="mt-2 text-[15px] text-[#76716d]">
                Check the spelling or try a broader term. Not sure what you need? Our designers can help.
              </p>
              <button
                onClick={() => openConsultation("Design Consultation")}
                className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-[#ff5d55] text-white text-sm font-medium rounded-full hover:bg-[#e94e47] transition-colors cursor-pointer"
              >
                Book a free consultation
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Popular searches (empty query or no results) */}
          {(!query || results.length === 0) && (
            <div className={query ? "text-center" : ""}>
              <div className="text-[11px] font-semibold text-[#a29d98] uppercase tracking-wider mb-3">
                Popular Searches
              </div>
              <div className={`flex flex-wrap gap-2 ${query ? "justify-center" : ""}`}>
                {POPULAR_SEARCHES.map((term) => (
                  <button
                    key={term}
                    onClick={() => submit(term)}
                    className="px-4 py-1.5 bg-[#f5f0ea] hover:bg-red-50 hover:text-[#ff5d55] text-sm text-[#4a4541] rounded-full transition-colors capitalize cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
      <ConsultationModal />
      <Toast />
    </div>
  );
}
