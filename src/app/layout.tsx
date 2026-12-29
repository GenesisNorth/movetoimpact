import type { Metadata, Viewport } from "next";
import "@fontsource/young-serif/400.css";
import "@fontsource-variable/work-sans";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./gallery.css";
import "./ten.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Motion } from "@/components/Motion";
import { CurrencyProvider } from "@/components/Currency";
import { site } from "@/lib/site";

const description = "Move to Impact supports students and young mothers in Nigeria with scholarships, academic competitions, learning materials and year-round follow-up. Celebrating our 10th anniversary.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Move to Impact | Building tomorrow, today", template: "%s | Move to Impact" },
  description,
  openGraph: { title: "Move to Impact", description, type: "website", locale: "en_NG", images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Students laughing together at a Move to Impact edition" }] },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#ffffff" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG">
      <body>
        <CurrencyProvider>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Motion />
        </CurrencyProvider>
      </body>
    </html>
  );
}
