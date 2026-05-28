import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Neon Black E-Tech Private Limited | IT Solutions & Software Development",
    template: "%s | Neon Black E-Tech",
  },
  description:
    "Neon Black E-Tech Private Limited delivers enterprise-grade software development, web & mobile apps, cloud & DevOps, cybersecurity, and IT consulting services from India.",
  keywords: [
    "software development",
    "web development",
    "mobile app development",
    "IT consulting",
    "cloud services",
    "DevOps",
    "cybersecurity",
    "e-commerce development",
    "UI/UX design",
    "Neon Black",
    "Neon Black E-Tech",
  ],
  authors: [{ name: "Neon Black E-Tech Private Limited" }],
  creator: "Neon Black E-Tech Private Limited",
  publisher: "Neon Black E-Tech Private Limited",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Neon Black E-Tech Private Limited",
    title: "Neon Black E-Tech Private Limited | IT Solutions & Software Development",
    description:
      "Enterprise-grade software development, web & mobile apps, cloud & DevOps, cybersecurity, and IT consulting services from India.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Neon Black E-Tech Private Limited | IT Solutions & Software Development",
    description:
      "Enterprise-grade software development, web & mobile apps, cloud & DevOps, cybersecurity, and IT consulting services from India.",
  },
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
      { url: "/web-app-manifest-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/web-app-manifest-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
  },
  manifest: "/manifest.json",
  other: {
    "apple-mobile-web-app-title": "Neon Black E-Tech Private Limited",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Neon Black E-Tech Private Limited",
  url: siteUrl,
  logo: `${siteUrl}/full_logo.png`,
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-6393883301",
    contactType: "customer service",
    availableLanguage: ["English", "Hindi"],
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kaushambi",
    addressRegion: "Uttar Pradesh",
    addressCountry: "IN",
  },
  sameAs: [
    "https://www.linkedin.com",
    "https://www.instagram.com",
    "https://x.com",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Neon Black E-Tech",
  alternateName: "Neon Black E-Tech Private Limited",
  url: siteUrl,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://api.fontshare.com/v2/css?f[]=general-sans@400,500,700,600&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteJsonLd),
          }}
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
