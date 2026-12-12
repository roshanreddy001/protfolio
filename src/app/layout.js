import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import CursorGlow from "@/components/ui/CursorGlow";
import { getSiteUrl, SITE_CONFIG } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: SITE_CONFIG.title,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "Roshan Reddy Basava",
    "Roshan Reddy",
    "Roshan Reddy Basava portfolio",
    "Roshan Reddy Basava VIT-AP",
    "Backend Engineer",
    "Java Spring Boot Developer",
    "Backend System Design",
    "Kubernetes",
    "Jenkins CI/CD",
    "SQL Database Management",
    "Greater Hyderabad Software Engineer",
  ],
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.linkedin }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "profile",
    firstName: "Roshan Reddy",
    lastName: "Basava",
    username: "roshanreddy001",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    url: "/",
    siteName: SITE_CONFIG.shortTitle,
    locale: "en_IN",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.name} — Portfolio Preview`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    images: ["/opengraph-image"],
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body>
        <CursorGlow />
        {children}
      </body>
    </html>
  );
}
