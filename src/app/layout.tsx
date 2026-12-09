import type { Metadata } from "next";
import { Source_Sans_3 } from "next/font/google";
import { siteConfig } from "@/config/site";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { assetUrl } from "@/lib/assets";
import { themeBootScript } from "@/lib/theme";
import "./globals.css";




const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  display: "swap",
});

{/*export const metadata: Metadata = {
  title: {
    default: `${siteConfig.abbreviation} — ${siteConfig.name}`,
    template: `%s | ${siteConfig.abbreviation}`,
  },
  description: siteConfig.tagline,
  applicationName: siteConfig.abbreviation,
};*/}

export const metadata: Metadata = {
  metadataBase: new URL("https://apx-solutions.com"),

  title: {
    default: `${siteConfig.abbreviation} — ${siteConfig.name}`,
    template: `%s | ${siteConfig.abbreviation}`,
  },

  description:
    "APPLIED SOLUTIONS eXPERTS (APX) is a Kenyan technology and innovation company helping institutions, businesses and the next generation use technology to learn, build, solve and grow.",

  applicationName: siteConfig.abbreviation,

  openGraph: {
    type: "website",
    locale: "en_KE",
    url: "/",
    siteName: siteConfig.name,
    title: "APX — Technology, Innovation & Digital Solutions in Kenya",
    description:
      "Discover APX: technology solutions, software development, STEM and robotics, digital skills, mentorship and IT services for institutions and businesses in Kenya.",
    images: [
      {
        url: "/logos/watsup.png",
        width: 467,
        height: 467,
        alt: "APPLIED SOLUTIONS eXPERTS — APX",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "APX — Technology, Innovation & Digital Solutions in Kenya",
    description:
      "Technology solutions, software development, STEM, robotics, digital skills and IT services in Kenya.",
        images: [
      {
        url: "/logos/x.png",
        width: 2173, // Set to x.png's actual banner width
        height: 492, // Set to x.png's actual banner height
        alt: "APPLIED SOLUTIONS eXPERTS — APX",
      },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://apx-solutions.com/#organization",
      name: "APPLIED SOLUTIONS eXPERTS",
      alternateName: "APX",
      url: "https://apx-solutions.com/",
      logo: {
        "@type": "ImageObject",
        url: "https://apx-solutions.com/logos/websitedarklogo.png",
      },
      description:
        "APX is a Kenyan technology and innovation company helping institutions, businesses and the next generation use technology to learn, build, solve and grow.",
          knowsAbout: [
            "Software development",
            "Web development",
            "Search engine optimization",
            "ERP systems",
            "Business management systems",
            "Information technology solutions",
            "STEM education",
            "Robotics",
            "Coding and programming",
            "Arduino and electronics",
            "Junior Secondary School education",
            "Digital skills and mentorship",
            "CCTV installation",
            "Computer networking",
            "IT support",
          ],
    },
    {
      "@type": "WebSite",
      "@id": "https://apx-solutions.com/#website",
      url: "https://apx-solutions.com/",
      name: "APPLIED SOLUTIONS eXPERTS",
      alternateName: "APX",
      description:
        "Technology, innovation and digital solutions for institutions, businesses and the next generation.",
      inLanguage: "en-KE",
      publisher: {
        "@id": "https://apx-solutions.com/#organization",
      },
    },
  ],
};



const logoAssetStyles = {
  ["--logo-light" as string]: assetUrl("/logos/light_website_logo.png"),
  ["--logo-dark" as string]: assetUrl("/logos/websitedarklogo.png"),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={sourceSans.variable}
      style={logoAssetStyles}
      suppressHydrationWarning
    >
      <head>
          <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />

            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
              }}
            />
          

      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
