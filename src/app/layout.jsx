import "./globals.css";
import "../App.css";
import { Archivo } from "next/font/google";
import { SITE_URL, NAME, ROLE, TITLE, DESCRIPTION, SAME_AS, KNOWS_ABOUT, OG_IMAGE } from "../lib/site";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: `%s | ${NAME}` },
  description: DESCRIPTION,
  applicationName: NAME,
  authors: [{ name: NAME, url: SITE_URL }],
  creator: NAME,
  category: "technology",
  keywords: [
    "Sojan O Nelson",
    "Sojan Nelson",
    "software engineer Bangalore",
    "full-stack developer",
    "React developer",
    "Next.js developer",
    "Node.js developer",
    "IoT software engineer",
    "web application security",
    "portfolio",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: NAME,
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    firstName: "Sojan",
    lastName: "Nelson",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f3f4f6",
};

export default function RootLayout({ children }) {
  const person = {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: NAME,
    alternateName: "Sojan Nelson",
    url: SITE_URL,
    image: `${SITE_URL}/assets/profile.webp`,
    jobTitle: ROLE,
    worksFor: { "@type": "Organization", name: "Webyfy IOT Pvt Ltd" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "East West College of Management, Bangalore" },
    address: { "@type": "PostalAddress", addressLocality: "Bangalore", addressCountry: "IN" },
    knowsAbout: KNOWS_ABOUT,
    sameAs: SAME_AS,
  };
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      person,
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: NAME,
        description: DESCRIPTION,
        inLanguage: "en",
        publisher: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profile`,
        url: SITE_URL,
        name: TITLE,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/#person` },
      },
    ],
  };

  return (
    <html lang="en" className={archivo.variable} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <div id="root">{children}</div>
      </body>
    </html>
  );
}
