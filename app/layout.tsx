import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { generateLocalBusinessSchema } from "@/lib/schema";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0284c7",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: {
    default: "Jasa Saluran Mampet Bandung & Pipa Bocor | Klinik Pipa",
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  category: "Plumbing Service",
  keywords: [
    "klinik pipa",
    "klinik pipa bandung",
    "jasa saluran mampet bandung",
    "jasa saluran mampet terdekat",
    "jasa saluran mampet",
    "jasa deteksi pipa bocor bandung",
    "detox pipa air bandung",
    "ahli mampet terdekat",
    "cuci pipa",
    "cara mengetahui kebocoran pipa air di rumah",
    "deteksi pipa bocor bandung",
    "biaya deteksi pipa bocor",
    "detox pipa kotor bandung",
    "cuci pipa air bersih bandung",
    "pelancaran pipa mampet tanpa bongkar",
    "tukang pipa bocor bandung 24 jam",
    "pelancar wc mampet bandung",
    "saluran wastafel mampet bandung",
    "kamera endoskop pipa bandung",
    "hydro jetting bandung",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },
  alternates: {
    canonical: siteConfig.domain,
  },
  other: {
    "geo.region": "ID-JB",
    "geo.placename": "Bandung",
    "geo.position": "-6.8928;107.5959",
    "ICBM": "-6.8928, 107.5959",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    title: "Jasa Saluran Mampet Bandung & Pipa Bocor | Klinik Pipa",
    description: siteConfig.description,
    url: siteConfig.domain,
    siteName: siteConfig.name,
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: `${siteConfig.domain}/logo%20landscape.png`,
        width: 1200,
        height: 630,
        alt: "Klinik Pipa - Jasa Saluran Mampet Bandung & Deteksi Pipa Bocor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jasa Saluran Mampet Bandung & Pipa Bocor | Klinik Pipa",
    description: siteConfig.description,
    images: [`${siteConfig.domain}/logo%20landscape.png`],
  },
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = generateLocalBusinessSchema();

  return (
    <html lang="id" className={`${plusJakartaSans.variable} scroll-smooth`}>
      <head>
        {/* Injected Global LocalBusiness JSON-LD Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
      </head>
      <body className="bg-slate-50 text-slate-900 min-h-screen flex flex-col font-sans antialiased selection:bg-emerald-500 selection:text-white">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <FloatingWhatsApp />
        <Footer />
      </body>
    </html>
  );
}
