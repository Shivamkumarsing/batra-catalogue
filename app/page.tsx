"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import BrandLogo from "@/components/BrandLogo";
import { GoldCornerBottomLeft, GoldCornerTopRight } from "@/components/GoldLines";

export default function HomePage() {
  return (
    <main className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-12 overflow-hidden bg-[#FAF5EC]">
      {/* Left: Full-bleed Luxury Commercial Kitchen Photograph */}
      <section className="relative lg:col-span-6 min-h-[42vh] sm:min-h-[48vh] lg:min-h-screen bg-[#15120F] overflow-hidden">
        <Image
          src="/images/hero-kitchen.jpg"
          alt="Professional stainless steel cookware in a warm commercial kitchen"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover object-center"
        />

        {/* Subtle dark gradient at top-left and edges for crisp contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/10 to-black/45 pointer-events-none"
        />

        {/* Top-left Brand Lockup */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 p-6 sm:p-8 lg:p-10"
        >
          <BrandLogo variant="horizontal" tone="light" size="md" />
        </motion.div>

        {/* Bottom-left delicate gold geometric curves */}
        <GoldCornerBottomLeft className="absolute bottom-0 left-0 w-44 sm:w-56 lg:w-64 opacity-85 z-10" />
      </section>

      {/* Right: Warm Cream Editorial Welcome Panel */}
      <section className="relative lg:col-span-6 bg-cream-radial flex flex-col items-center justify-center px-6 sm:px-12 lg:px-16 py-14 sm:py-16 lg:py-20 lg:border-l lg:border-[#C59F59]/30">
        {/* Top-right delicate gold geometric curves */}
        <GoldCornerTopRight className="absolute top-0 right-0 w-44 sm:w-60 lg:w-72 opacity-85" />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="relative z-10 w-full max-w-md flex flex-col items-center text-center"
        >
          {/* Stacked Gold Monogram + Wordmark */}
          <BrandLogo variant="stacked" tone="dark" size="lg" />

          {/* Eyebrow Divider */}
          <div className="w-full max-w-[300px] flex items-center gap-3.5 my-7 sm:my-8">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C59F59]/60 to-[#C59F59]/80" />
            <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.26em] uppercase text-[#5C4E3E] whitespace-nowrap">
              Premium Collection
            </span>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#C59F59]/60 to-[#C59F59]/80" />
          </div>

          {/* Welcome Headline */}
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[44px] text-[#1E1915] leading-[1.15] tracking-tight">
            Welcome to
            <br />
            Batra Utensils
          </h1>

          {/* Subtitle */}
          <p className="mt-4 text-sm sm:text-[15px] text-[#5C5248] leading-relaxed max-w-[290px]">
            Explore professional kitchenware for every culinary space.
          </p>

          {/* Primary CTA */}
          <Link
            href="/category"
            className="mt-8 sm:mt-10 w-full max-w-[300px] bg-[#221D18] hover:bg-[#15120F] text-[#E6C57E] border border-[#C59F59]/45 hover:border-[#C59F59] px-8 py-4 rounded-xl text-xs sm:text-[13px] font-semibold tracking-[0.22em] uppercase shadow-[0_14px_34px_rgba(30,25,21,0.18)] hover:shadow-[0_18px_40px_rgba(30,25,21,0.26)] hover:-translate-y-0.5 transition-all duration-300 inline-flex items-center justify-center gap-3 group"
          >
            <span>Enter Store</span>
            <ArrowRight className="w-4 h-4 text-[#C59F59] group-hover:translate-x-1 transition-transform" />
          </Link>

          {/* Footer Heritage Tagline */}
          <div className="w-full max-w-[320px] flex items-center gap-3 mt-10 sm:mt-12">
            <span className="h-px flex-1 bg-[#C59F59]/40" />
            <span className="text-[11px] font-medium tracking-wide text-[#5C5248] whitespace-nowrap">
              Premium Quality • Trusted Since 1980
            </span>
            <span className="h-px flex-1 bg-[#C59F59]/40" />
          </div>
        </motion.div>
      </section>
    </main>
  );
}
