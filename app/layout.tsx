import type { Metadata, Viewport } from "next";
import { Fraunces, Outfit } from "next/font/google";
import { CartProvider } from "@/components/CartProvider";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { getSiteUrl, site } from "@/lib/site";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${site.name} — Skin & hair`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  robots: site.preview ? { index: false, follow: false } : { index: true, follow: true },
  openGraph: {
    title: `${site.name} — Skin & hair`,
    description: site.description,
    type: "website",
    locale: "en_IN",
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Skin & hair`,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#f3eee7",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${fraunces.variable}`}>
      <body className="flex min-h-dvh w-full min-w-0 flex-col overflow-x-clip font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        {site.preview && (
          <div className="bg-ink px-4 py-2 text-center text-[12px] leading-5 text-paper">
            <p className="mx-auto max-w-3xl text-pretty">
              Preview shop · products and prices stand in until the real catalogue is added
            </p>
          </div>
        )}
        <CartProvider>
          <Header />
          <main id="main" className="min-w-0 flex-1">
            {children}
          </main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
