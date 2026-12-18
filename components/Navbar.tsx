"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Menu,
  Search,
  User,
  X,
  Phone,
  Mail,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { categories } from "@/lib/products";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [buyerName, setBuyerName] = useState("");
  const [buyerPhone, setBuyerPhone] = useState("");
  const [inquiryNote, setInquiryNote] = useState("");

  const openAccountDrawer = () => {
    try {
      const savedPhone = localStorage.getItem("phone");
      const savedName = localStorage.getItem("buyer_name");
      if (savedPhone) setBuyerPhone(savedPhone);
      if (savedName) setBuyerName(savedName);
    } catch {
      // ignore storage errors
    }
    setAccountOpen(true);
  };

  useEffect(() => {
    document.body.style.overflow = mobileOpen || accountOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen, accountOpen]);

  const isCollectionsActive =
    pathname?.startsWith("/category") || pathname?.startsWith("/product");

  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      e.preventDefault();
      setMobileOpen(false);
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleWhatsAppInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (buyerPhone) localStorage.setItem("phone", buyerPhone);
      if (buyerName) localStorage.setItem("buyer_name", buyerName);
    } catch {
      // ignore storage errors
    }

    const lines = [
      "Hi Batra Utensils Store! I would like to inquire about wholesale/bulk kitchenware.",
      buyerName ? `Name: ${buyerName}` : "",
      buyerPhone ? `Phone: +91 ${buyerPhone}` : "",
      inquiryNote ? `Requirement: ${inquiryNote}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://api.whatsapp.com/send?phone=919711261091&text=${encodeURIComponent(lines)}`,
      "_blank"
    );
  };

  return (
    <>
      <header className="bg-[#1E1A16] border-b border-[#C59F59]/20 sticky top-0 z-40 w-full shadow-[0_6px_24px_rgba(15,12,10,0.22)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between">
          {/* Left: Mobile Menu + Brand */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="md:hidden p-2 -ml-2 text-[#FAF5EC]/85 hover:text-[#C59F59] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>

            <Link
              href="/category"
              className="focus:outline-none hover:opacity-95 transition-opacity"
            >
              <BrandLogo variant="horizontal" tone="light" size="sm" />
            </Link>
          </div>

          {/* Center Navigation Links (matches mockup) */}
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-10"
          >
            <Link
              href="/"
              className={`relative py-1.5 text-sm tracking-wide transition-colors ${
                pathname === "/"
                  ? "text-[#FAF5EC] font-medium"
                  : "text-[#DFD5C5]/80 hover:text-[#FAF5EC]"
              }`}
            >
              Home
            </Link>

            <Link
              href="/category"
              className={`relative py-1.5 text-sm tracking-wide transition-colors ${
                isCollectionsActive
                  ? "text-[#FAF5EC] font-medium after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[1.5px] after:bg-[#C59F59]"
                  : "text-[#DFD5C5]/80 hover:text-[#FAF5EC]"
              }`}
            >
              Collections
            </Link>

            <a
              href="#contact"
              onClick={handleContactClick}
              className="relative py-1.5 text-sm tracking-wide text-[#DFD5C5]/80 hover:text-[#FAF5EC] transition-colors"
            >
              Contact
            </a>
          </nav>

          {/* Right Actions: Search + Account / Store Drawer */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => router.push("/search")}
              aria-label="Search products"
              title="Search all products"
              className="p-2 rounded-full text-[#DFD5C5]/80 hover:text-[#C59F59] hover:bg-white/5 transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            <button
              type="button"
              onClick={openAccountDrawer}
              aria-label="Store info and quick inquiry"
              title="Store Info & Bulk Inquiry"
              className="p-2 rounded-full text-[#C59F59] hover:text-[#E2C280] hover:bg-white/5 transition-colors cursor-pointer"
            >
              <User className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative h-full w-[82%] max-w-xs bg-[#1E1A16] text-[#FAF5EC] shadow-2xl flex flex-col border-r border-[#C59F59]/20">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#C59F59]/15">
              <BrandLogo variant="horizontal" tone="light" size="sm" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="p-1.5 text-[#DFD5C5] hover:text-[#C59F59] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-5 space-y-6">
              <div className="space-y-1">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2.5 rounded-xl text-sm font-medium text-[#FAF5EC]/90 hover:bg-white/5 hover:text-[#C59F59]"
                >
                  Home
                </Link>
                <Link
                  href="/category"
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2.5 rounded-xl text-sm font-medium text-[#C59F59] bg-white/5"
                >
                  All Collections
                </Link>
                <Link
                  href="/search"
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2.5 rounded-xl text-sm font-medium text-[#FAF5EC]/90 hover:bg-white/5 hover:text-[#C59F59]"
                >
                  Search Catalogue
                </Link>
                <a
                  href="#contact"
                  onClick={handleContactClick}
                  className="block px-3 py-2.5 rounded-xl text-sm font-medium text-[#FAF5EC]/90 hover:bg-white/5 hover:text-[#C59F59]"
                >
                  Contact Us
                </a>
              </div>

              <div>
                <p className="px-3 mb-2 text-[10px] font-semibold tracking-[0.22em] uppercase text-[#C59F59]/80">
                  Collections
                </p>
                <div className="space-y-0.5">
                  {categories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/category/${cat.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between px-3 py-2 rounded-lg text-sm text-[#DFD5C5]/85 hover:bg-white/5 hover:text-[#FAF5EC]"
                    >
                      <span>{cat.name}</span>
                      <span className="text-[11px] text-[#C59F59]/75">
                        {cat.images.length}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Store Info & Quick Inquiry Drawer */}
      {accountOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="absolute inset-0 bg-black/55 backdrop-blur-xs"
            onClick={() => setAccountOpen(false)}
          />
          <aside className="relative h-full w-full max-w-md bg-[#FAF5EC] text-[#1E1915] shadow-2xl flex flex-col border-l border-[#E5D9C5]">
            <div className="bg-[#1E1A16] px-6 py-5 flex items-center justify-between border-b border-[#C59F59]/20">
              <BrandLogo variant="horizontal" tone="light" size="sm" />
              <button
                type="button"
                onClick={() => setAccountOpen(false)}
                aria-label="Close panel"
                className="p-1.5 text-[#DFD5C5] hover:text-[#C59F59] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#B58D47] mb-1">
                  Trusted Since 1980
                </p>
                <h2 className="font-serif text-2xl text-[#1E1915]">
                  Trade &amp; Bulk Inquiries
                </h2>
                <p className="text-sm text-[#5C5248] mt-1.5 leading-relaxed">
                  Connect directly with our hospitality specialists for bulk pricing, hotel fit-outs, and custom kitchenware orders.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3">
                <a
                  href="tel:+919711261091"
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-[#E5D9C5] hover:border-[#C59F59] transition-colors"
                >
                  <div className="w-9 h-9 rounded-full bg-[#1E1A16] text-[#C59F59] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#8C7B68]">
                      Call Direct
                    </p>
                    <p className="text-sm font-semibold text-[#1E1915]">
                      +91 97112 61091
                    </p>
                  </div>
                </a>

                <a
                  href="mailto:batrautensilsstore@gmail.com"
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-[#E5D9C5] hover:border-[#C59F59] transition-colors"
                >
                  <div className="w-9 h-9 rounded-full bg-[#1E1A16] text-[#C59F59] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#8C7B68]">
                      Email Desk
                    </p>
                    <p className="text-sm font-semibold text-[#1E1915]">
                      batrautensilsstore@gmail.com
                    </p>
                  </div>
                </a>
              </div>

              <form
                onSubmit={handleWhatsAppInquiry}
                className="bg-white rounded-2xl border border-[#E5D9C5] p-5 space-y-4 shadow-xs"
              >
                <p className="font-serif text-lg text-[#1E1915]">
                  Request a Custom Quote
                </p>

                <div>
                  <label
                    htmlFor="buyer-name"
                    className="block text-xs uppercase tracking-wider text-[#6E6052] mb-1.5"
                  >
                    Your Name / Business
                  </label>
                  <input
                    id="buyer-name"
                    name="buyerName"
                    type="text"
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    placeholder="e.g. Grand Palace Hotel"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5D9C5] bg-[#FAF5EC]/50 text-sm outline-none focus:border-[#C59F59]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="buyer-phone"
                    className="block text-xs uppercase tracking-wider text-[#6E6052] mb-1.5"
                  >
                    Phone Number
                  </label>
                  <div className="relative flex items-center">
                    <span className="absolute left-3.5 text-xs font-semibold text-[#6E6052]">
                      +91
                    </span>
                    <input
                      id="buyer-phone"
                      name="buyerPhone"
                      type="tel"
                      value={buyerPhone}
                      onChange={(e) =>
                        setBuyerPhone(e.target.value.replace(/[^0-9]/g, ""))
                      }
                      maxLength={10}
                      placeholder="98XXXXXXXX"
                      className="w-full pl-11 pr-3.5 py-2.5 rounded-xl border border-[#E5D9C5] bg-[#FAF5EC]/50 text-sm outline-none focus:border-[#C59F59]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-note"
                    className="block text-xs uppercase tracking-wider text-[#6E6052] mb-1.5"
                  >
                    Requirement Notes
                  </label>
                  <textarea
                    id="inquiry-note"
                    name="inquiryNote"
                    rows={3}
                    value={inquiryNote}
                    onChange={(e) => setInquiryNote(e.target.value)}
                    placeholder="Collections or quantities you are looking for..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5D9C5] bg-[#FAF5EC]/50 text-sm outline-none focus:border-[#C59F59] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#1E1A16] hover:bg-[#2A241E] text-[#C59F59] border border-[#C59F59]/40 py-3 rounded-xl text-xs font-semibold tracking-[0.18em] uppercase flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  Send via WhatsApp
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
