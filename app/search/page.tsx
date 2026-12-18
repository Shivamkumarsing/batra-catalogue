"use client";

import { Suspense, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft, Search, X } from "lucide-react";
import { categories } from "@/lib/products";
import { getProductNameFromImage } from "@/lib/utils";
import CatalogueProductCard from "@/components/CatalogueProductCard";
import { GoldCornerTopRight } from "@/components/GoldLines";

const PAGE_SIZE = 48;

function SearchCatalogueContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";

  const [query, setQuery] = useState(initialQuery);
  const [selectedSlug, setSelectedSlug] = useState<string>("all");
  const [visibleLimit, setVisibleLimit] = useState(PAGE_SIZE);

  const allProducts = useMemo(
    () =>
      categories.flatMap((cat) =>
        cat.images.map((img, index) => ({
          name: getProductNameFromImage(img, cat.name),
          category: cat.name,
          slug: cat.slug,
          index,
          image: img,
        }))
      ),
    []
  );

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allProducts.filter((product) => {
      if (selectedSlug !== "all" && product.slug !== selectedSlug) {
        return false;
      }
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q)
      );
    });
  }, [allProducts, query, selectedSlug]);

  const displayedProducts = useMemo(
    () => filteredProducts.slice(0, visibleLimit),
    [filteredProducts, visibleLimit]
  );

  const handleQueryChange = (value: string) => {
    setQuery(value);
    setVisibleLimit(PAGE_SIZE);
  };

  return (
    <div className="bg-cream-radial min-h-screen relative overflow-hidden pb-20">
      <GoldCornerTopRight className="fixed top-16 right-0 w-44 sm:w-64 opacity-40 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        <button
          type="button"
          onClick={() => router.push("/category")}
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#8C6D36] hover:text-[#1E1915] transition-colors mb-6 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Collections</span>
        </button>

        <div className="text-center max-w-2xl mx-auto">
          <h1 className="font-serif text-3xl sm:text-5xl text-[#1E1915] tracking-tight">
            Search Our Catalogue
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#5C5248]">
            Browse across {allProducts.length.toLocaleString()} hospitality and kitchenware essentials.
          </p>

          {/* Search Pill */}
          <div className="mt-7 flex items-center bg-white/95 rounded-full border border-[#E5D9C5] focus-within:border-[#C59F59] shadow-[0_10px_32px_rgba(30,25,21,0.06)] px-5 py-3.5">
            <Search className="w-5 h-5 text-[#8C7B68] mr-3 shrink-0" />
            <input
              id="search-catalogue"
              name="q"
              type="text"
              autoFocus
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder="Search cookware, chafing dishes, glassware..."
              aria-label="Search catalogue"
              className="w-full bg-transparent outline-none text-sm sm:text-[15px] text-[#1E1915] placeholder-[#9B8E7E]"
            />
            {query && (
              <button
                type="button"
                onClick={() => handleQueryChange("")}
                aria-label="Clear search"
                className="p-1 text-[#9B8E7E] hover:text-[#1E1915] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Collection Filter Chips */}
        <div className="mt-8 flex items-center gap-2 overflow-x-auto sm:flex-wrap sm:overflow-visible no-scrollbar pb-2">
          <button
            type="button"
            onClick={() => {
              setSelectedSlug("all");
              setVisibleLimit(PAGE_SIZE);
            }}
            className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap transition-colors cursor-pointer ${
              selectedSlug === "all"
                ? "bg-[#1E1A16] text-[#E6C57E] border border-[#C59F59]/50"
                : "bg-white text-[#5C5248] border border-[#E5D9C5] hover:border-[#C59F59]"
            }`}
          >
            All ({allProducts.length})
          </button>

          {categories.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => {
                setSelectedSlug(cat.slug);
                setVisibleLimit(PAGE_SIZE);
              }}
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap transition-colors cursor-pointer ${
                selectedSlug === cat.slug
                  ? "bg-[#1E1A16] text-[#E6C57E] border border-[#C59F59]/50"
                  : "bg-white text-[#5C5248] border border-[#E5D9C5] hover:border-[#C59F59]"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Results Count */}
        <div className="mt-6 mb-5 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[#8C6D36] font-semibold">
          <span>
            {filteredProducts.length.toLocaleString()}{" "}
            {filteredProducts.length === 1 ? "Product" : "Products"} Found
          </span>
        </div>

        {/* Results */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 bg-white/90 border border-[#E5D9C5] rounded-2xl p-10 text-center max-w-md mx-auto">
            <p className="font-serif text-2xl text-[#1E1915]">
              No matching products
            </p>
            <p className="text-sm text-[#5C5248] mt-2">
              Try a broader term or switch collection filters.
            </p>
            <button
              type="button"
              onClick={() => {
                handleQueryChange("");
                setSelectedSlug("all");
              }}
              className="mt-5 px-5 py-2.5 rounded-full bg-[#1E1A16] text-[#C59F59] text-xs font-semibold uppercase tracking-wider cursor-pointer"
            >
              Clear Search
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {displayedProducts.map((p) => (
                <CatalogueProductCard
                  key={`${p.slug}-${p.index}`}
                  slug={p.slug}
                  index={p.index}
                  name={p.name}
                  image={p.image}
                  categoryLabel={p.category}
                />
              ))}
            </div>

            {filteredProducts.length > visibleLimit && (
              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleLimit((prev) => prev + PAGE_SIZE)}
                  className="bg-[#1E1A16] hover:bg-[#2A241E] text-[#E6C57E] border border-[#C59F59]/40 px-8 py-3.5 rounded-xl text-xs font-semibold uppercase tracking-[0.2em] shadow-sm transition-colors cursor-pointer"
                >
                  Load More ({filteredProducts.length - visibleLimit} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-cream-radial min-h-screen flex items-center justify-center text-sm text-[#5C5248]">
          Loading catalogue...
        </div>
      }
    >
      <SearchCatalogueContent />
    </Suspense>
  );
}
