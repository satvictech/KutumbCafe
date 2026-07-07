import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Kutumb Cafe · Best Restaurant & Cafe in Nangloi",
  description:
    "The Kutumb Cafe — where Nangloi comes together over great coffee, wholesome food and a warm, family-first vibe. Dine in, order online or reserve your table.",
  keywords: [
    "Kutumb Cafe",
    "cafe in Nangloi",
    "best restaurant Nangloi",
    "coffee Nangloi",
    "family cafe Delhi",
  ],
  openGraph: {
    title: "The Kutumb Cafe · Best Restaurant & Cafe in Nangloi",
    description:
      "Where Nangloi comes together over great coffee and wholesome food.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${poppins.variable} overflow-x-hidden antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
