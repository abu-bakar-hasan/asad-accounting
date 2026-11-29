import type { Metadata, Viewport } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { LanguageProvider } from "@/lib/i18n";
import { business } from "@/config/business";
import { siteConfig } from "@/config/site";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#17452D",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${business.name} — Pakur, Jharkhand`,
    template: `%s | ${business.shortName}`,
  },
  description: siteConfig.description,
  applicationName: business.name,
  authors: [{ name: business.proprietor }],
  creator: business.proprietor,
  publisher: business.name,
  category: "Accounting & Tax Consultancy",
  formatDetection: {
    telephone: false,
    address: false,
    email: false,
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    alternateLocale: ["hi_IN"],
    siteName: business.name,
    title: `${business.name} — Pakur, Jharkhand`,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${business.name} — Pakur, Jharkhand`,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "Uurnm6VBnYO92Pnavgz6L1ine-dBnH0CA3F0FjLf-mE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400..700&family=Plus+Jakarta+Sans:ital,wght@0,300..800;1,300..800&display=swap"
          rel="stylesheet"
        />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLMs.txt" />
      </head>
      <body
        className="min-h-full flex flex-col bg-background text-foreground font-sans antialiased selection:bg-sage-200 selection:text-brand-950"
        suppressHydrationWarning
      >
        <LanguageProvider>
          <Header />
          <div className="flex-1">{children}</div>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
