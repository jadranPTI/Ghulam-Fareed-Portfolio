import type { Metadata, Viewport } from "next";
import { Roboto, Sora } from "next/font/google";
import Link from "next/link";
import Header from "@/components/Header";
import { nav, site } from "@/data/site";
import "./globals.css";

const display = Sora({ subsets: ["latin"], variable: "--font-display" });
const body = Roboto({ subsets: ["latin"], variable: "--font-body" });

const title = `${site.name} | ${site.role} in ${site.city}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  authors: [{ name: site.name, url: site.github }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: site.name, title, description: site.description, url: "/", locale: "en_US" },
  twitter: { card: "summary_large_image", title, description: site.description },
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large" } },
};

export const viewport: Viewport = {
  themeColor: "#0b0012",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} data-scroll-behavior="smooth">
      {/* browser extensions such as Grammarly add attributes to body before React loads */}
      <body suppressHydrationWarning>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <footer className="footer">
          <div className="wrap footer-row">
            <Link className="brand grad" href="/#home" aria-label="Ghulam Fareed, home">Fareed&lt;/&gt;</Link>
            <nav aria-label="Footer">
              {nav.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
            </nav>
          </div>
          <p className="wrap">&copy; {site.name}. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
