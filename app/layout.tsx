import type { Metadata, Viewport } from "next";
import { Jost, Montserrat } from "next/font/google";
import { PROMOTER, SITE_NAME, SITE_URL } from "@/lib/site";
import { FACEBOOK_URL, TIKTOK_URL, WHATSAPP_GROUP_URL } from "@/lib/contact";
import { Analytics } from "@/components/analytics";
import "./globals.css";

/* Charte : Futura en police principale (Jost en est l'équivalent libre), Montserrat en secondaire. */
const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const description =
  "Yérima Na'ari transmet, en Fulfulde de Garoua, les clés du développement personnel, de l'éducation financière et de l'entrepreneuriat pour éveiller les consciences du Grand Nord Cameroun. Rejoignez la communauté WhatsApp.";

export const viewport: Viewport = {
  themeColor: "#105D73",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Yérima Na'ari — Éveiller les consciences du Grand Nord",
    template: `%s | ${SITE_NAME}`,
  },
  description,
  keywords: [
    "Yérima Na'ari",
    "Yerima Naari",
    "Grand Nord Cameroun",
    "Garoua",
    "Fulfulde",
    "éducation financière",
    "développement personnel",
    "entrepreneuriat",
    "e-book",
    "formation",
    "Nord Cameroun",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: PROMOTER,
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: SITE_NAME,
    title: "Yérima Na'ari — La pauvreté n'est pas une fatalité",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Yérima Na'ari — Éveiller les consciences du Grand Nord",
    description,
  },
  robots: { index: true, follow: true },
  appleWebApp: { capable: true, title: SITE_NAME, statusBarStyle: "default" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  description,
  logo: `${SITE_URL}/brand/logo-vertical.png`,
  sameAs: [TIKTOK_URL, FACEBOOK_URL, WHATSAPP_GROUP_URL],
  founder: { "@type": "Person", name: PROMOTER, alternateName: SITE_NAME, image: `${SITE_URL}/photos/yerima.jpg` },
  areaServed: "Grand Nord Cameroun",
  knowsLanguage: ["fr", "ff"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${jost.variable} ${montserrat.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-cream text-ink font-sans">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
