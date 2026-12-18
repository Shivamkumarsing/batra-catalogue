"use client";

import { useRef } from "react";
import { FileText, ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { pdfCatalogs } from "@/lib/pdfCatalogs";

export default function CatalogPdfTabs() {
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  const scrollByAmount = (direction: "left" | "right") => {
    if (!scrollerRef.current) return;
    scrollerRef.current.scrollBy({
      left: direction === "left" ? -280 : 280,
      behavior: "smooth",
    });
  };

  return (
    <section aria-label="Brand PDF Catalogues" className="mt-6 sm:mt-7 max-w-5xl mx-auto">
      <div className="flex items-center justify-between px-1 mb-2.5">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8C6D36]">
            Brand PDF Catalogues
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#1E1A16] text-[#E6C57E]">
            {pdfCatalogs.length}
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => scrollByAmount("left")}
            aria-label="Scroll PDF tabs left"
            className="w-7 h-7 rounded-full bg-white border border-[#E5D9C5] hover:border-[#C59F59] text-[#4A4036] hover:text-[#1E1915] flex items-center justify-center shadow-2xs transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount("right")}
            aria-label="Scroll PDF tabs right"
            className="w-7 h-7 rounded-full bg-white border border-[#E5D9C5] hover:border-[#C59F59] text-[#4A4036] hover:text-[#1E1915] flex items-center justify-center shadow-2xs transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1.5 scroll-smooth"
      >
        {pdfCatalogs.map((pdf) => (
          <a
            key={pdf.id}
            href={pdf.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group shrink-0 inline-flex items-center gap-2.5 pl-2 pr-3.5 py-2 rounded-full bg-white/95 hover:bg-[#1E1A16] border border-[#E5D9C5] hover:border-[#C59F59]/60 shadow-[0_4px_14px_rgba(30,25,21,0.05)] hover:shadow-[0_10px_24px_rgba(30,25,21,0.14)] transition-all duration-200"
          >
            <span className="w-7 h-7 rounded-full bg-[#1E1A16] group-hover:bg-[#C59F59] text-[#C59F59] group-hover:text-[#1E1A16] flex items-center justify-center shrink-0 transition-colors">
              <FileText className="w-3.5 h-3.5" />
            </span>

            <span className="text-xs sm:text-[13px] font-medium text-[#1E1915] group-hover:text-[#FAF5EC] whitespace-nowrap transition-colors">
              {pdf.label}
            </span>

            <span className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#FAF5EC] group-hover:bg-white/10 text-[#8C6D36] group-hover:text-[#E6C57E] transition-colors">
              PDF
            </span>

            <ArrowUpRight className="w-3.5 h-3.5 text-[#9E8458] group-hover:text-[#C59F59] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        ))}
      </div>
    </section>
  );
}
