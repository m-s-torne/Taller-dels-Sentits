import type { Metadata } from "next";
import { Toaster } from 'react-hot-toast';
import localFont from 'next/font/local';
import "./globals.css";
import Header from "./_components/Header";
import Footer from "./_components/Footer";
import FloatingContactButtons from "./_components/ui/FloatingContactButtons";
import { siteConfig } from "./_lib/siteConfig";
import { StructuredData } from "./_components/StructuredData";

// Fonts auto-allotjades (woff2 de @fontsource, subset latin, OFL): next/font/google
// les descarrega en temps de build i ha tombat el desplegament a Vercel dues vegades.
// Playfair nomes s'aplica a h1-h6. Els titulars fan servir font-light (300) via
// SectionHeading i font-bold (700) a les pagines legals; 500 i 600 no s'usen en
// cap encapcalament, i no hi ha cap h1-h6 en cursiva (les cites son <p>, Inter).
const playfair = localFont({
  src: [
    { path: './_assets/fonts/playfair-display-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './_assets/fonts/playfair-display-latin-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-playfair',
  display: 'swap',
  fallback: ['Georgia', 'serif'],
});

const inter = localFont({
  src: './_assets/fonts/inter-latin-wght-normal.woff2',
  weight: '100 900',
  style: 'normal',
  variable: '--font-inter',
  display: 'swap',
  fallback: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl!),
  title: {
    default: "Taller dels Sentits - Artteràpia a Vilanova i la Geltrú",
    template: "%s | Taller dels Sentits",
  },
  description: "Centre d'artteràpia i expressió plàstica a Vilanova i la Geltrú. Oferim un espai de permís i escolta, i un acompanyament acurat a través de l'art...",
  keywords: [
    "artteràpia", "Vilanova i la Geltrú", "teràpia art", 
    "art teràpia", "centre artteràpia", "artteràpia individual",
    "artteràpia grupal", "teràpia emocional", "gestalt",
    "artperdins", "art per dins"
  ],
  authors: [
    { name: "Taller dels Sentits" }, 
    { name: "Marc Serra i Torné" }
  ],
  creator: "Taller dels Sentits",
  publisher: "Taller dels Sentits",
  openGraph: {
    type: "website",
    locale: "ca_ES",
    url: siteConfig.siteUrl,
    siteName: "Taller dels Sentits",
    title: "Taller dels Sentits - Artteràpia a Vilanova i la Geltrú",
    description: "Centre d'artteràpia i expressió plàstica a Vilanova i la Geltrú. Oferim un espai de permís i escolta, i un acompanyament acurat a través de l'art...",
    images: [
      {
        url: "/api/og",
        width: 1200,
        height: 630,
        alt: "Taller dels Sentits - Centre d'Artteràpia",
      },
    ],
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
  alternates: {
    canonical: siteConfig.siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ca">
      <head>
        {/* Sense preconnect a fonts.gstatic.com: les fonts son locals (next/font/local)
            i se serveixen des del nostre domini; mai ens hi connectem.
            PageSpeed el marcava com "preconnexio no utilitzada". */}
        <StructuredData />
      </head>
      <body
        className={`${playfair.variable} ${inter.variable} antialiased`}
      >
        <div className="overflow-x-hidden max-w-[100vw]">
          <Header logoImg="/logo-taller-dels-sentits.svg"/>
          {children}
          <Footer/>
          <FloatingContactButtons />
          <Toaster position="top-center" />
        </div>
      </body>
    </html>
  );
}
