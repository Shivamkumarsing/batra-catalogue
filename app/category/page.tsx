"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Search, ArrowRight, X } from "lucide-react";
import { motion } from "framer-motion";
import { categories } from "@/lib/products";
import { collectionCovers } from "@/lib/collectionCovers";
import { GoldCornerBottomLeft, GoldCornerTopRight } from "@/components/GoldLines";
import CatalogPdfTabs from "@/components/CatalogPdfTabs";

export default function CollectionsPage() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const totalProducts = useMemo(
    () => categories.reduce((sum, cat) => sum + (cat.images?.length || 0), 0),
    []
  );

  const filteredCategories = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return categories;
    return categories.filter((cat) =>
      cat.name.toLowerCase().includes(trimmed)
    );
  }, [query]);

  const handleProductSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      router.push("/search");
      return;
    }
    if (filteredCategories.length === 0) {
      router.push(`/search?q=${encodeURIComponent(trimmed)}`);
    } else if (filteredCategories.length === 1) {
      router.push(`/category/${filteredCategories[0].slug}`);
    } else {
      router.push(`/search?q=${encodeURIComponent(trimmed)}`);
    }
  };

  return (
    <div className="bg-cream-radial min-h-screen relative overflow-hidden">
      {/* Subtle decorative gold lines */}
      <GoldCornerTopRight className="fixed top-16 right-0 w-48 sm:w-64 opacity-45 pointer-events-none" />
      <GoldCornerBottomLeft className="fixed bottom-0 left-0 w-52 sm:w-72 opacity-65 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl mx-auto"
        >
          <h1 className="font-serif text-4xl sm:text-5xl text-[#1E1915] tracking-tight">
            Explore Our Collections
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[#5C5248] font-normal">
            Professional essentials for kitchens that perform.
          </p>

          {/* Search Pill */}
          <form
            onSubmit={handleProductSearchSubmit}
            className="mt-7 sm:mt-8 max-w-xl mx-auto relative"
          >
            <div className="flex items-center bg-white/95 rounded-full border border-[#E5D9C5] focus-within:border-[#C59F59] shadow-[0_10px_32px_rgba(30,25,21,0.06)] focus-within:shadow-[0_12px_36px_rgba(197,159,89,0.16)] transition-all px-5 py-3.5">
              <input
                id="search-collections"
                name="searchCollections"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search collections..."
                aria-label="Search collections"
                className="w-full bg-transparent outline-none text-sm sm:text-[15px] text-[#1E1915] placeholder-[#9B8E7E]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="p-1 mr-1 text-[#9B8E7E] hover:text-[#1E1915] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="submit"
                aria-label="Search catalogue"
                className="p-1 text-[#4A4036] hover:text-[#B58D47] transition-colors cursor-pointer"
              >
                <Search className="w-5 h-5" />
              </button>
            </div>

            {query.trim().length > 0 && (
              <div className="mt-3 flex items-center justify-center">
                <Link
                  href={`/search?q=${encodeURIComponent(query.trim())}`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8C6D36] hover:text-[#1E1915] bg-[#FAF5EC]/90 border border-[#C59F59]/35 px-4 py-1.5 rounded-full shadow-xs transition-colors"
                >
                  <span>
                    Search all {totalProducts.toLocaleString()} products for &ldquo;{query.trim()}&rdquo;
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}
          </form>
        </motion.div>

        {/* Scrolling Brand PDF Catalogue Tabs */}
        <CatalogPdfTabs />

        {/* Collections 2-Column Horizontal Cards Grid */}
        {filteredCategories.length === 0 ? (
          <div className="mt-14 max-w-md mx-auto text-center bg-white/85 border border-[#E5D9C5] rounded-2xl p-8 shadow-sm">
            <p className="font-serif text-2xl text-[#1E1915]">
              No matching collection
            </p>
            <p className="mt-2 text-sm text-[#5C5248]">
              Try searching across individual products for &ldquo;{query.trim()}&rdquo;.
            </p>
            <div className="mt-5 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setQuery("")}
                className="px-4 py-2 rounded-full border border-[#DFD1BA] text-xs font-semibold uppercase tracking-wider text-[#5C5248] hover:border-[#1E1915] hover:text-[#1E1915] cursor-pointer"
              >
                Show All
              </button>
              <Link
                href={`/search?q=${encodeURIComponent(query.trim())}`}
                className="px-5 py-2 rounded-full bg-[#1E1A16] text-[#C59F59] text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2 hover:bg-[#2A241E]"
              >
                <span>Search Products</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-7 sm:mt-8 grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
            {filteredCategories.map((cat, idx) => {
              const coverSrc = collectionCovers[cat.slug] || cat.image;

              return (
                <motion.div
                  key={cat.slug}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.32) }}
                >
                  <Link
                    href={`/category/${cat.slug}`}
                    className="group relative flex items-stretch h-44 sm:h-48 rounded-2xl overflow-hidden bg-[#1E1A16] border border-[#C59F59]/20 shadow-[0_12px_30px_rgba(25,20,15,0.14)] hover:-translate-y-1 hover:shadow-[0_22px_45px_rgba(25,20,15,0.22)] hover:border-[#C59F59]/45 transition-all duration-300"
                  >
                    {/* Left Editorial Photograph fading smoothly into dark espresso */}
                    <div className="relative w-[48%] sm:w-[56%] h-full overflow-hidden shrink-0">
                      <Image
                        src={coverSrc}
                        alt={cat.name}
                        fill
                        sizes="(max-width: 768px) 60vw, 32vw"
                        className="object-cover object-left group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-[#1E1A16]/45 via-72% to-[#1E1A16]"
                      />
                    </div>

                    {/* Right Espresso Content Panel */}
                    <div className="relative flex-1 min-w-0 bg-[#1E1A16] pr-4 sm:pr-6 pl-2 py-5 flex flex-col justify-center">
                      {/* Soft bleed overlap on left edge */}
                      <div
                        aria-hidden="true"
                        className="absolute -left-8 top-0 bottom-0 w-10 bg-gradient-to-r from-transparent to-[#1E1A16] pointer-events-none"
                      />

                      <div className="relative z-10 pr-10 sm:pr-9">
                        <h2 className="font-serif text-[17px] sm:text-2xl text-[#FAF5EC] leading-snug tracking-wide group-hover:text-[#E8CC8F] transition-colors break-words">
                          {cat.name}
                        </h2>
                        <p className="mt-1.5 text-xs sm:text-[13px] font-medium text-[#C8AD7E] tracking-wide">
                          {cat.images?.length || 0} Products
                        </p>
                      </div>

                      {/* Circular Gold Arrow Button */}
                      <span
                        aria-hidden="true"
                        className="absolute bottom-4 right-4 sm:bottom-5 sm:right-5 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#C8A25A] group-hover:bg-[#E0BE78] text-[#1E1A16] flex items-center justify-center shadow-md group-hover:scale-105 transition-all duration-300"
                      >
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
