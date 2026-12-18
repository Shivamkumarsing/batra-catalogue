"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useMemo, useState } from "react";
import { ChevronLeft, Search, X, ArrowUpDown, MessageCircle } from "lucide-react";
import { categories } from "@/lib/products";
import { categoryBanners } from "@/lib/categoryBanners";
import {
  buildWhatsAppQuoteUrl,
  getProductNameFromImage,
  getProductSubBrand,
} from "@/lib/utils";
import CatalogueProductCard from "@/components/CatalogueProductCard";
import { GoldCornerTopRight } from "@/components/GoldLines";

type SortMode = "default" | "az" | "za";
type BrandFilter = "all" | "Nadir" | "Ocean";

export default function CategoryDetailPage() {
  const params = useParams();
  const slug = decodeURIComponent(params.slug as string);

  const [filterText, setFilterText] = useState("");
  const [sortMode, setSortMode] = useState<SortMode>("default");
  const [brandFilter, setBrandFilter] = useState<BrandFilter>("all");

  const category = categories.find((c) => c.slug === slug);

  const indexedItems = useMemo(() => {
    if (!category) return [];
    return category.images.map((img, index) => ({
      img,
      index,
      name: getProductNameFromImage(img, category.name),
      subBrand: getProductSubBrand(img),
    }));
  }, [category]);

  const hasSubBrands = useMemo(
    () => indexedItems.some((item) => item.subBrand !== null),
    [indexedItems]
  );

  const visibleItems = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    let list = indexedItems.filter((item) => {
      if (brandFilter !== "all" && item.subBrand !== brandFilter) {
        return false;
      }
      if (q && !item.name.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });

    if (sortMode === "az") {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortMode === "za") {
      list = [...list].sort((a, b) => b.name.localeCompare(a.name));
    }

    return list;
  }, [indexedItems, filterText, brandFilter, sortMode]);

  if (!category) {
    return (
      <div className="bg-cream-radial min-h-[70vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-3xl border border-[#E5D9C5] p-8 text-center shadow-sm">
          <p className="text-xs uppercase tracking-[0.2em] text-[#B58D47] font-semibold">
            404 • Catalogue
          </p>
          <h1 className="font-serif text-3xl text-[#1E1915] mt-2">
            Collection Not Found
          </h1>
          <p className="text-sm text-[#5C5248] mt-2">
            The collection you requested could not be located.
          </p>
          <Link
            href="/category"
            className="mt-6 inline-flex items-center gap-2 bg-[#1E1A16] text-[#C59F59] px-6 py-3 rounded-xl text-xs font-semibold uppercase tracking-[0.18em]"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to Collections
          </Link>
        </div>
      </div>
    );
  }

  const activeBanner = categoryBanners[category.slug];

  const handleBulkInquiry = () => {
    const url = buildWhatsAppQuoteUrl(
      `the ${category.name} collection (bulk inquiry)`
    );
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="bg-cream-radial min-h-screen relative overflow-hidden pb-20">
      <GoldCornerTopRight className="fixed top-16 right-0 w-44 sm:w-64 opacity-40 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-5">
          <Link
            href="/category"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#8C6D36] hover:text-[#1E1915] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>All Collections</span>
          </Link>
        </nav>

        {/* Category Hero Banner */}
        {activeBanner && (
          <div className="mb-6">
            <h1 className="sr-only">{category.name}</h1>
            <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-[#DFD1BA] shadow-[0_14px_38px_rgba(30,25,21,0.08)] bg-[#1E1A16]">
              <Image
                src={activeBanner.src}
                alt={`${category.name} collection banner`}
                width={activeBanner.width}
                height={activeBanner.height}
                priority
                sizes="(max-width: 1280px) 100vw, 1216px"
                className="w-full h-auto block"
              />
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E5D9C5]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B58D47]">
              Showing {visibleItems.length} of {category.images.length} Products
            </p>
            {!activeBanner && (
              <h1 className="mt-2 font-serif text-3xl sm:text-5xl text-[#1E1915] tracking-tight">
                {category.name}
              </h1>
            )}
          </div>

          <button
            type="button"
            onClick={handleBulkInquiry}
            className="inline-flex items-center justify-center gap-2.5 bg-[#1E1A16] hover:bg-[#2A241E] text-[#E6C57E] border border-[#C59F59]/40 px-6 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-[0.18em] shadow-sm transition-all w-fit cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 text-[#C59F59]" />
            <span>Bulk Quote Inquiry</span>
          </button>
        </div>

        {/* Filter & Sort Controls */}
        <div className="mt-6 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2.5">
            {hasSubBrands && (
              <>
                {(["all", "Nadir", "Ocean"] as const).map((brand) => (
                  <button
                    key={brand}
                    type="button"
                    onClick={() => setBrandFilter(brand)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-[0.14em] transition-all cursor-pointer ${
                      brandFilter === brand
                        ? "bg-[#1E1A16] text-[#E6C57E] border border-[#C59F59]/50 shadow-xs"
                        : "bg-white text-[#5C5248] border border-[#E5D9C5] hover:border-[#C59F59]"
                    }`}
                  >
                    {brand === "all" ? "All Glassware" : brand}
                  </button>
                ))}
              </>
            )}

            <button
              type="button"
              onClick={() =>
                setSortMode((prev) =>
                  prev === "default" ? "az" : prev === "az" ? "za" : "default"
                )
              }
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#E5D9C5] hover:border-[#C59F59] text-xs font-semibold uppercase tracking-[0.14em] text-[#4A4036] transition-colors cursor-pointer"
            >
              <ArrowUpDown className="w-3.5 h-3.5 text-[#B58D47]" />
              <span>
                Sort:{" "}
                {sortMode === "default"
                  ? "Featured"
                  : sortMode === "az"
                    ? "A – Z"
                    : "Z – A"}
              </span>
            </button>
          </div>

          {/* Search within category */}
          <div className="relative w-full md:w-80">
            <div className="flex items-center bg-white rounded-full border border-[#E5D9C5] focus-within:border-[#C59F59] px-4 py-2.5 shadow-xs">
              <Search className="w-4 h-4 text-[#8C7B68] mr-2.5 shrink-0" />
              <input
                id="filter-category-products"
                name="filterCategoryProducts"
                type="text"
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
                placeholder={`Filter ${category.name.toLowerCase()}...`}
                aria-label={`Filter ${category.name}`}
                className="w-full bg-transparent outline-none text-sm text-[#1E1915] placeholder-[#9B8E7E]"
              />
              {filterText && (
                <button
                  type="button"
                  onClick={() => setFilterText("")}
                  aria-label="Clear filter"
                  className="p-0.5 text-[#9B8E7E] hover:text-[#1E1915] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {visibleItems.length === 0 ? (
          <div className="bg-white/90 border border-[#E5D9C5] rounded-2xl p-10 text-center max-w-md mx-auto my-12">
            <p className="font-serif text-2xl text-[#1E1915]">
              No matching products
            </p>
            <p className="text-sm text-[#5C5248] mt-2">
              Try clearing your filter or searching across the entire catalogue.
            </p>
            <div className="mt-5 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setFilterText("");
                  setBrandFilter("all");
                }}
                className="px-4 py-2 rounded-full border border-[#DFD1BA] text-xs font-semibold uppercase tracking-wider text-[#5C5248] cursor-pointer"
              >
                Reset Filters
              </button>
              <Link
                href={`/search?q=${encodeURIComponent(filterText)}`}
                className="px-5 py-2 rounded-full bg-[#1E1A16] text-[#C59F59] text-xs font-semibold uppercase tracking-wider"
              >
                Search All
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {visibleItems.map((item) => (
              <CatalogueProductCard
                key={`${slug}-${item.index}`}
                slug={slug}
                index={item.index}
                name={item.name}
                image={item.img}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
