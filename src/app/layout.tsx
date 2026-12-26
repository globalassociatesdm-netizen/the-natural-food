import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { AuthProvider } from "@/context/AuthContext";
import { NotificationProvider } from "@/context/NotificationContext";
import { ProductProvider } from "@/context/ProductContext";
import { getSiteUrl, getSiteUrlObject } from "@/lib/site";

const sansFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const serifFont = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: getSiteUrlObject(),
  alternates: {
    canonical: "./",
  },
  title: "The Natural Food | Premium Dry Fruits, Nuts, Seeds & Gift Hampers",
  description:
    "Nature's finest dry fruits, California almonds, jumbo cashews, Afghan walnuts, chia seeds, and curated gift hampers. Freshly harvested, handpicked, and delivered across India from Coimbatore.",
  keywords: [
    "The Natural Food",
    "Dry Fruits Coimbatore",
    "Buy Almonds Online India",
    "Premium Cashews",
    "Organic Seeds",
    "Corporate Gift Hampers",
    "Diwali Dry Fruit Boxes",
    "Healthy Snacks India",
  ],
  authors: [{ name: "The Natural Food" }],
  openGraph: {
    title: "The Natural Food | Nature's Finest",
    description: "Premium nuts, wholesome dry fruits, nutritious seeds, and thoughtful gifts.",
    url: siteUrl,
    siteName: "The Natural Food",
    images: [
      {
        url: "/images/logo.webp",
        width: 1200,
        height: 630,
        alt: "The Natural Food",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  icons: {
    icon: "/images/favicon.jpg",
    apple: "/images/favicon.jpg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${sansFont.variable} ${serifFont.variable} scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#171C19] antialiased selection:bg-[#2D6A4F] selection:text-white"
      >
        <NotificationProvider>
          <AuthProvider>
            <ProductProvider>
              <WishlistProvider>
                <CartProvider>
                  {children}
                </CartProvider>
              </WishlistProvider>
            </ProductProvider>
          </AuthProvider>
        </NotificationProvider>
      </body>
    </html>
  );
}
