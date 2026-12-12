import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { BackToTop } from "@/components/ui/back-to-top";
import { CookieConsent } from "@/components/ui/cookie-consent";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { ToastProvider } from "@/components/providers/toast-provider";
import { siteConfig } from "@/data/site";
import { siteUrl } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sable – Independent creative studio",
    template: "%s | Sable",
  },
  description: siteConfig.description,
  applicationName: "Sable",
  authors: [{ name: "Sable Creative Studio" }],
  creator: "Sable Creative Studio",
  publisher: "Sable Creative Studio",
  keywords: [
    "creative studio",
    "brand strategy",
    "visual identity",
    "digital product design",
    "web design",
    "Islamabad",
    "Pakistan",
    "free website template",
    "free Next.js template",
    "portfolio website template",
    "download website source code",
    "open source website",
    "Jawad Iftikhar",
  ],
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": `${siteUrl}/feed.xml` },
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: siteUrl,
    siteName: "Sable",
    title: "Sable – Independent creative studio",
    description: siteConfig.description,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Sable – Independent creative studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sable – Independent creative studio",
    description: siteConfig.description,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F3F2EF" },
    { media: "(prefers-color-scheme: dark)", color: "#151515" },
  ],
};

const themeScript = `(function(){try{var t=localStorage.getItem('sable-theme');var d=t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d);document.documentElement.style.colorScheme=d?'dark':'light'}catch(e){}})();`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#studio`,
      name: "Sable",
      legalName: siteConfig.legalName,
      url: siteUrl,
      email: siteConfig.email,
      telephone: siteConfig.phone,
      description: siteConfig.description,
      foundingDate: "2012",
      areaServed: ["Pakistan", "South Asia", "Worldwide"],
      address: {
        "@type": "PostalAddress",
        streetAddress: siteConfig.offices[0].address,
        addressLocality: siteConfig.offices[0].city,
        addressCountry: "PK",
      },
      location: siteConfig.offices.map((office) => ({
        "@type": "Place",
        name: `${siteConfig.name} ${office.city}`,
        address: {
          "@type": "PostalAddress",
          streetAddress: office.address,
          addressLocality: office.city,
          addressCountry: office.country,
        },
      })),
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Sable",
      description: siteConfig.description,
      inLanguage: "en",
      publisher: { "@id": `${siteUrl}/#studio` },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body id="top" className="min-h-screen antialiased">
        <a
          href="#main"
          className="fixed top-3 left-3 z-[400] -translate-y-20 bg-ink px-4 py-3 text-xs font-semibold tracking-[0.1em] text-paper uppercase transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <ThemeProvider>
          <ToastProvider>
            <CustomCursor />
            <Header />
            <main id="main">{children}</main>
            <Footer />
            <BackToTop />
            <CookieConsent />
          </ToastProvider>
        </ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
