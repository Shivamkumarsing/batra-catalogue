"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ChevronLeft,
  MessageCircle,
  Phone,
  ShieldCheck,
  Package,
  Truck,
  ArrowRight,
} from "lucide-react";
import { categories } from "@/lib/products";
import {
  buildWhatsAppQuoteUrl,
  encodePublicAssetPath,
  getProductNameFromImage,
  getProductSubBrand,
  parseProductRouteId,
} from "@/lib/utils";
import CatalogueProductCard from "@/components/CatalogueProductCard";
import { GoldCornerTopRight } from "@/components/GoldLines";

export default function ProductDetailsPage() {
  const params = useParams();
  const id = params.id as string;
  const { slug, index } = parseProductRouteId(id);

  const category = categories.find((c) => c.slug === slug);

  if (
    !category ||
    !Number.isInteger(index) ||
    index < 0 ||
    index >= category.images.length
  ) {
    return (
      <div className="bg-cream-radial min-h-[70vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-3xl border border-[#E5D9C5] p-8 text-center shadow-sm">
          <p className="text-xs uppercase tracking-[0.2em] text-[#B58D47] font-semibold">
            404 • Catalogue
          </p>
          <h1 className="font-serif text-3xl text-[#1E1915] mt-2">
            Product Not Found
          </h1>
          <p className="text-sm text-[#5C5248] mt-2">
            We couldn&apos;t locate this item in our catalogue.
          </p>
          <Link
            href="/category"
            className="mt-6 inline-flex items-center gap-2 bg-[#1E1A16] text-[#C59F59] px-6 py-3 rounded-xl text-xs font-semibold uppercase tracking-[0.18em]"
          >
            <ChevronLeft className="w-4 h-4" />
            Explore Collections
          </Link>
        </div>
      </div>
    );
  }

  const productImage = category.images[index];
  const productName = getProductNameFromImage(productImage, category.name);
  const subBrand = getProductSubBrand(productImage);

  // Curated related items from the same collection (excluding current item)
  const relatedItems = category.images
    .map((img, i) => ({
      img,
      index: i,
      name: getProductNameFromImage(img, category.name),
    }))
    .filter((item) => item.index !== index)
    .slice(0, 8);

  const handleQuote = () => {
    const url = buildWhatsAppQuoteUrl(
      productName,
      productImage,
      window.location.origin
    );
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="bg-cream-radial min-h-screen">
      {/* Split Product Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#E5D9C5]">
        {/* Left: Cream Gallery Stage */}
        <section className="lg:col-span-6 px-5 sm:px-10 lg:px-14 py-8 sm:py-12 lg:py-16 flex flex-col justify-center">
          <div className="max-w-[540px] w-full mx-auto">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#8C6D36] mb-6"
            >
              <Link
                href="/category"
                className="hover:text-[#1E1915] transition-colors"
              >
                Collections
              </Link>
              <span>/</span>
              <Link
                href={`/category/${category.slug}`}
                className="hover:text-[#1E1915] transition-colors"
              >
                {category.name}
              </Link>
              <span>/</span>
              <span className="text-[#1E1915] truncate max-w-[180px] sm:max-w-xs">
                {productName}
              </span>
            </nav>

            <div className="relative bg-white rounded-3xl border border-[#E5D9C5] shadow-[0_18px_48px_rgba(30,25,21,0.07)] aspect-square p-6 sm:p-10 flex items-center justify-center overflow-hidden group">
              <Image
                src={encodePublicAssetPath(productImage)}
                alt={productName}
                fill
                unoptimized
                priority
                sizes="(max-width: 1024px) 92vw, 540px"
                className="p-6 sm:p-10 object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
              />
              {subBrand && (
                <span className="absolute top-5 left-5 bg-[#1E1A16] text-[#E3C17B] border border-[#C59F59]/35 text-[11px] font-semibold tracking-[0.18em] px-3.5 py-1.5 rounded-full uppercase">
                  {subBrand}
                </span>
              )}
            </div>
          </div>
        </section>

        {/* Right: Dark Espresso Editorial Details */}
        <section className="relative lg:col-span-6 bg-[#1E1A16] text-[#FAF5EC] px-6 sm:px-10 lg:px-14 py-12 sm:py-16 flex flex-col justify-center overflow-hidden">
          <GoldCornerTopRight className="absolute top-0 right-0 w-48 sm:w-64 opacity-50 pointer-events-none" />

          <div className="relative z-10 max-w-xl">
            <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#C59F59]">
              {category.name} &nbsp;•&nbsp; SKU {slug.toUpperCase()}-{index + 1}
            </p>

            <h1 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[44px] text-[#FAF5EC] leading-[1.15]">
              {productName}
            </h1>

            <div className="w-20 h-px bg-[#C59F59]/50 my-6" />

            <p className="text-sm sm:text-[15px] text-[#CFC3B0] leading-relaxed">
              Crafted for demanding commercial kitchens, banquets, hotels, and discerning dining spaces. The{" "}
              <span className="text-[#FAF5EC] font-medium">{productName}</span> combines enduring structural quality with an elevated presentation finish.
            </p>

            {/* Hospitality Highlights */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-xl bg-white/[0.04] border border-[#C59F59]/20 p-3.5">
                <ShieldCheck className="w-4 h-4 text-[#C59F59] mb-2" />
                <p className="text-xs font-semibold text-[#FAF5EC]">
                  Commercial Grade
                </p>
                <p className="text-[11px] text-[#A89A87] mt-0.5">
                  Built for daily service
                </p>
              </div>

              <div className="rounded-xl bg-white/[0.04] border border-[#C59F59]/20 p-3.5">
                <Package className="w-4 h-4 text-[#C59F59] mb-2" />
                <p className="text-xs font-semibold text-[#FAF5EC]">
                  Bulk &amp; Trade Rates
                </p>
                <p className="text-[11px] text-[#A89A87] mt-0.5">
                  Custom order volume
                </p>
              </div>

              <div className="rounded-xl bg-white/[0.04] border border-[#C59F59]/20 p-3.5">
                <Truck className="w-4 h-4 text-[#C59F59] mb-2" />
                <p className="text-xs font-semibold text-[#FAF5EC]">
                  Pan-India Dispatch
                </p>
                <p className="text-[11px] text-[#A89A87] mt-0.5">
                  Safe hospitality packing
                </p>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-8 space-y-3">
              <button
                type="button"
                onClick={handleQuote}
                className="w-full bg-[#C59F59] hover:bg-[#D7B575] text-[#1E1A16] py-4 px-6 rounded-xl text-xs sm:text-sm font-bold tracking-[0.2em] uppercase shadow-[0_12px_30px_rgba(197,159,89,0.25)] transition-all flex items-center justify-center gap-3 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Get Quote on WhatsApp</span>
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href="tel:+919711261091"
                  className="py-3 px-4 rounded-xl border border-[#C59F59]/35 hover:border-[#C59F59] text-[#FAF5EC] text-xs font-semibold tracking-[0.16em] uppercase flex items-center justify-center gap-2 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#C59F59]" />
                  <span>Call +91 97112 61091</span>
                </a>

                <Link
                  href={`/category/${category.slug}`}
                  className="py-3 px-4 rounded-xl border border-white/15 hover:border-[#C59F59]/50 text-[#DFD5C5] hover:text-[#FAF5EC] text-xs font-semibold tracking-[0.16em] uppercase flex items-center justify-center gap-2 transition-colors"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Back to {category.name}</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Related Products from Same Collection */}
      {relatedItems.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B58D47]">
                From the Collection
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#1E1915] mt-1">
                More {category.name} Essentials
              </h2>
            </div>

            <Link
              href={`/category/${category.slug}`}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#1E1915] hover:text-[#B58D47] transition-colors"
            >
              <span>View all {category.images.length} items</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {relatedItems.map((item) => (
              <CatalogueProductCard
                key={`${category.slug}-${item.index}`}
                slug={category.slug}
                index={item.index}
                name={item.name}
                image={item.img}
              />
            ))}
          </div>

          {/* Quick links to explore other collections */}
          <div className="mt-14 pt-10 border-t border-[#E5D9C5]">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6D36] mb-4">
              Explore Other Collections
            </p>
            <div className="flex flex-wrap gap-2.5">
              {categories
                .filter((c) => c.slug !== category.slug)
                .map((c) => (
                  <Link
                    key={c.slug}
                    href={`/category/${c.slug}`}
                    className="px-4 py-2 rounded-full bg-white border border-[#E5D9C5] hover:border-[#C59F59] hover:bg-[#1E1A16] hover:text-[#E6C57E] text-xs font-medium text-[#4A4036] transition-colors"
                  >
                    {c.name}
                  </Link>
                ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
