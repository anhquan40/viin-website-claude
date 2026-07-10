import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://viin.example.org";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "VIIN — Vietnam Impact Investing Network",
    template: "%s · VIIN",
  },
  description:
    "VIIN is the digital home of Vietnam's impact investing ecosystem — connecting investors, enterprises, foundations, universities, ecosystem builders and government to accelerate impact investing in Vietnam.",
  keywords: [
    "Vietnam impact investing",
    "VIIN",
    "impact investing Vietnam",
    "impact ecosystem",
    "social enterprise Vietnam",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "VIIN — Vietnam Impact Investing Network",
    title: "VIIN — Vietnam Impact Investing Network",
    description:
      "Connecting investors, enterprises, ecosystem builders, foundations and policymakers to accelerate impact investing in Vietnam.",
  },
  twitter: {
    card: "summary_large_image",
    title: "VIIN — Vietnam Impact Investing Network",
    description:
      "Connecting investors, enterprises, ecosystem builders, foundations and policymakers to accelerate impact investing in Vietnam.",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Vietnam Impact Investing Network",
  alternateName: "VIIN",
  url: siteUrl,
  description:
    "Vietnam's leading community of impact investors and ecosystem builders working together to accelerate the growth of impact investing and impact entrepreneurship.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-paper font-sans text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
