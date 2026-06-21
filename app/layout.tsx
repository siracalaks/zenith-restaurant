import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CookieBanner from "@/components/CookieBanner";
import ShowcasePixel from "@/components/ShowcasePixel";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Zenith Restaurant Berlin",
  description: "Wo Geschmack auf Kunst trifft. Michelin-Sternküche in Berlin-Mitte.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <ShowcasePixel />
        <SmoothScroll>
          {children}
          <CookieBanner />
        </SmoothScroll>
      </body>
    </html>
  );
}
