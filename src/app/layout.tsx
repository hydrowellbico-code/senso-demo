import type { Metadata } from "next";
import { Montserrat, Playfair_Display } from "next/font/google";
import AddedToCartModal from "@/components/AddedToCartModal";
import { CartProvider } from "@/components/CartProvider";
import CountryPopup from "@/components/CountryPopup";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import PortfolioBanner from "@/components/PortfolioBanner";
import "./globals.css";

// Free stand-ins for the licensed "Gotham" (Book/Bold/Light) and "Butler" faces.
const gotham = Montserrat({
  variable: "--font-gotham",
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
});

const butler = Playfair_Display({
  variable: "--font-butler",
  weight: ["400"],
  style: ["normal", "italic"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Senso Shoes - Home",
    template: "%s - Senso",
  },
  description: "Front-end recreation of the Senso storefront (portfolio demo).",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-AU" translate="no" suppressHydrationWarning className={`${gotham.variable} ${butler.variable}`}>
      <body>
        <PortfolioBanner />
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <AddedToCartModal />
          <CountryPopup />
        </CartProvider>
      </body>
    </html>
  );
}
