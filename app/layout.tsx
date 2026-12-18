import type { Metadata } from "next";
import { DM_Sans, Forum, Playfair_Display } from "next/font/google";
import "./globals.css";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const forum = Forum({
  weight: "400",
  variable: "--font-forum",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Batra Utensils Store | Professional Kitchenware & Hospitality",
  description:
    "Explore professional kitchenware, buffetware, chafing dishes, tableware, glassware, and commercial equipment. Trusted since 1980.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${forum.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-[#FAF5EC] text-[#1E1915]">
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
