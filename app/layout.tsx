import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider, themeInitScript } from "../components/ThemeProvider";
import "./globals.css";

const siteUrl = "https://diaaelkhouly.vercel.app";
const siteTitle = "Diaa Elkhouly | Full-Stack Web Developer";
const siteDescription =
  "Diaa Elkhouly is a full-stack web developer in Egypt, building web applications and digital experiences with React and Next.js.";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  applicationName: "Diaa Elkhouly Portfolio",
  authors: [{ name: "Diaa Elkhouly", url: siteUrl }],
  creator: "Diaa Elkhouly",
  publisher: "Diaa Elkhouly",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: "website",
    url: "/",
    siteName: "Diaa Elkhouly Portfolio",
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Diaa Elkhouly - Full-Stack Web Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/opengraph-image"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#050505" },
    { media: "(prefers-color-scheme: light)", color: "#f6f6f3" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: "Diaa Elkhouly",
        url: siteUrl,
        jobTitle: "Full-Stack Web Developer",
        description: siteDescription,
        email: "diaaelkhouly8@gmail.com",
        address: { "@type": "PostalAddress", addressCountry: "EG" },
        sameAs: [
          "https://github.com/DiaaElkhouly",
          "https://www.linkedin.com/in/diaa-elkhouly-42abb4339/",
        ],
        knowsAbout: [
          "Web development",
          "React",
          "Next.js",
          "TypeScript",
          "JavaScript",
          "E-commerce",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "Diaa Elkhouly Portfolio",
        inLanguage: "en",
        publisher: { "@id": `${siteUrl}/#person` },
      },
    ],
  };

  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
