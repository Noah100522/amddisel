import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.canonicalUrl),
  title: "A.M.D Diesel | Mecânica Diesel Móvel em Curitiba e Região",
  description: siteConfig.description,
  alternates: { canonical: "/" },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: ["/icon.svg"],
    apple: [{ url: "/icon.svg", type: "image/svg+xml" }]
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: siteConfig.name,
    title: "A.M.D Diesel | Mecânica Diesel Móvel em Curitiba e Região",
    description: siteConfig.description,
    url: siteConfig.canonicalUrl,
    images: [{ url: "/og-cover.svg", width: 1200, height: 630, alt: "A.M.D Diesel — Mecânica Diesel Móvel" }]
  },
  twitter: { card: "summary_large_image", title: "A.M.D Diesel | Mecânica Diesel Móvel", description: siteConfig.description },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: siteConfig.legalName,
    description: siteConfig.description,
    url: siteConfig.canonicalUrl,
    areaServed: siteConfig.regions.map((name) => ({ "@type": "Place", name })),
    address: undefined,
    telephone: "+55 41 99957-9498"
  };

  return (
    <html lang="pt-BR">
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}