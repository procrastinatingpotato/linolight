import type { Metadata, Viewport } from "next";
import "./globals.css";
import { CartProvider } from "@/components/Cart";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BagDrawer } from "@/components/BagDrawer";
import { PathBar, PathProvider, pathBootScript } from "@/components/Path";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { default: `${site.name} · Hand-carved linocut prints, textiles and candles`, template: `%s · ${site.name}` },
  description: site.description,
};

export const viewport: Viewport = {
  themeColor: "#1F2A5C",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: pathBootScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Inter:wght@400;500;600&display=swap"
        />
        <noscript>
          <style>{`.carve__cover,.carve__skip,.reveal__block{display:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <PathProvider>
        <CartProvider>
          <Header />
          <PathBar />
          <main id="main">{children}</main>
          <Footer />
          <BagDrawer />
        </CartProvider>
        </PathProvider>
      </body>
    </html>
  );
}
