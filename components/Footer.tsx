import Link from "next/link";
import { Phone, Mail } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { categories } from "@/lib/products";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[#1A1613] text-[#FAF5EC] border-t border-[#C59F59]/20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-14 pb-24 sm:pb-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <BrandLogo variant="horizontal" tone="light" size="md" />
            <p className="text-sm text-[#CFC3B0] leading-relaxed max-w-sm">
              Professional kitchenware, buffet systems, tableware, and commercial hospitality supplies curated for kitchens that perform.
            </p>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#C59F59]">
              Premium Quality • Trusted Since 1980
            </p>
          </div>

          {/* Quick Collections */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C59F59]">
              Collections
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-y-2 gap-x-4 text-sm text-[#DFD5C5]/85">
              {categories.slice(0, 6).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className="hover:text-[#C59F59] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C59F59]">
              Contact Us
            </h3>
            <div className="space-y-3 text-sm">
              <a
                href="tel:+919711261091"
                className="flex items-center gap-3 text-[#FAF5EC]/90 hover:text-[#C59F59] transition-colors"
              >
                <span className="w-8 h-8 rounded-full bg-white/5 border border-[#C59F59]/30 flex items-center justify-center text-[#C59F59]">
                  <Phone className="w-3.5 h-3.5" />
                </span>
                <span>+91 97112 61091</span>
              </a>

              <a
                href="mailto:batrautensilsstore@gmail.com"
                className="flex items-center gap-3 text-[#FAF5EC]/90 hover:text-[#C59F59] transition-colors"
              >
                <span className="w-8 h-8 rounded-full bg-white/5 border border-[#C59F59]/30 flex items-center justify-center text-[#C59F59]">
                  <Mail className="w-3.5 h-3.5" />
                </span>
                <span>batrautensilsstore@gmail.com</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#9E907E] sm:pr-44">
          <p>© {new Date().getFullYear()} Batra Utensils Store. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/" className="hover:text-[#C59F59] transition-colors">
              Home
            </Link>
            <Link href="/category" className="hover:text-[#C59F59] transition-colors">
              Collections
            </Link>
            <Link href="/search" className="hover:text-[#C59F59] transition-colors">
              Search
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
