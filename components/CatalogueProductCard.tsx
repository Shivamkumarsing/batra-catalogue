"use client";

import Image from "next/image";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import {
  buildWhatsAppQuoteUrl,
  encodePublicAssetPath,
  getProductSubBrand,
} from "@/lib/utils";

type CatalogueProductCardProps = {
  slug: string;
  index: number;
  name: string;
  image: string;
  categoryLabel?: string;
};

export default function CatalogueProductCard({
  slug,
  index,
  name,
  image,
  categoryLabel,
}: CatalogueProductCardProps) {
  const subBrand = getProductSubBrand(image);

  const handleQuoteClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const url = buildWhatsAppQuoteUrl(name, image, window.location.origin);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <Link
      href={`/product/${slug}-${index}`}
      className="bg-white rounded-2xl border border-[#EAE0D0] overflow-hidden flex flex-col group shadow-[0_6px_22px_rgba(30,25,21,0.04)] hover:shadow-[0_18px_40px_rgba(30,25,21,0.1)] hover:border-[#C59F59]/60 hover:-translate-y-1 transition-all duration-300 h-full"
    >
      <div className="p-3 pb-0">
        <div className="relative rounded-xl overflow-hidden bg-[#FAF6EE] aspect-[4/5] flex items-center justify-center p-3">
          <Image
            src={encodePublicAssetPath(image)}
            alt={name}
            fill
            unoptimized
            sizes="(max-width: 768px) 45vw, 22vw"
            className="p-3 object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500 ease-out"
          />
          {subBrand && (
            <span className="absolute top-2.5 left-2.5 bg-[#1E1A16]/85 backdrop-blur-xs text-[#E3C17B] border border-[#C59F59]/30 text-[10px] font-semibold tracking-[0.16em] px-2.5 py-1 rounded-full uppercase">
              {subBrand}
            </span>
          )}
        </div>
      </div>

      <div className="p-4 flex flex-col flex-1 items-center text-center">
        {categoryLabel && (
          <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#9E8458] mb-1">
            {categoryLabel}
          </p>
        )}

        <h3 className="font-serif text-[15px] sm:text-base text-[#1E1915] line-clamp-2 leading-snug mb-4">
          {name}
        </h3>

        <button
          type="button"
          onClick={handleQuoteClick}
          className="w-full mt-auto bg-[#1E1A16] hover:bg-[#C59F59] text-[#E6C57E] hover:text-[#1E1A16] border border-[#C59F59]/35 hover:border-[#C59F59] flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.16em] font-semibold py-2.5 px-3 rounded-xl transition-colors duration-200 cursor-pointer"
        >
          <MessageCircle className="w-3.5 h-3.5 shrink-0" />
          <span>Get Quote</span>
        </button>
      </div>
    </Link>
  );
}
