import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = "https://dental-kappa-five.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Best Dental Clinic in Puzhal, Chennai | Pain-Free Treatment | Care N Cure",
    template: "%s | Care N Cure Dental Centre",
  },
  description:
    "Care N Cure Dental Centre in Puzhal, Chennai offers painless dental treatments — root canal, implants, braces, teeth cleaning & cosmetic dentistry. Expert dentist. Book appointment today. Call 080563 90607.",
  keywords: [
    "dental clinic Puzhal",
    "dentist in Chennai",
    "best dental clinic in Chennai",
    "root canal treatment Chennai",
    "dental implants Chennai",
    "best dental clinic near me",
    "teeth cleaning Puzhal",
    "braces Chennai",
    "painless dental treatment Chennai",
    "Care N Cure dental",
    "cosmetic dentistry Chennai",
    "affordable dental clinic Puzhal",
    "dental clinic near Puzhal",
    "dentist Puzhal Chennai",
  ],
  authors: [{ name: "Care N Cure Multi-Speciality Dental Centre" }],
  creator: "Care N Cure Multi-Speciality Dental Centre",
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
    siteName: "Care N Cure Multi-Speciality Dental Centre",
    title: "Best Dental Clinic in Puzhal, Chennai | Care N Cure",
    description:
      "Painless dental treatments in Puzhal, Chennai — root canal, implants, braces & more. Expert dentist. Book today.",
    images: [
      {
        url: "/clinic-hero.webp",
        width: 1200,
        height: 630,
        alt: "Care N Cure Multi-Speciality Dental Centre - Best Dental Clinic in Puzhal Chennai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Dental Clinic in Puzhal, Chennai | Care N Cure",
    description:
      "Painless & Advanced Dental Care You Can Trust. Root canal, implants, braces & more. Call 080563 90607.",
    images: ["/clinic-hero.webp"],
  },
  alternates: {
    canonical: siteUrl,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Dentist", "LocalBusiness", "MedicalBusiness"],
      "@id": `${siteUrl}/#dentist`,
      name: "Care N Cure Multi-Speciality Dental Centre",
      description:
        "Multi-speciality dental clinic in Puzhal, Chennai offering painless treatments including root canal, dental implants, braces, teeth cleaning, and cosmetic dentistry.",
      url: siteUrl,
      telephone: "+918056390607",
      priceRange: "₹₹",
      image: [`${siteUrl}/clinic-hero.webp`, `${siteUrl}/carencure.png`],
      address: {
        "@type": "PostalAddress",
        streetAddress: "1st Floor, 31F, GNT Road, Anna Memorial Nagar",
        addressLocality: "Puzhal",
        addressRegion: "Tamil Nadu",
        postalCode: "600066",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 13.1563994,
        longitude: 80.2046028,
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
          opens: "10:00",
          closes: "14:30",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
          opens: "16:30",
          closes: "21:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Sunday"],
          opens: "10:00",
          closes: "14:00",
        },
      ],
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "5.0",
        reviewCount: "7",
        bestRating: "5",
        worstRating: "1",
      },
      hasMap:
        "https://www.google.com/maps/place/Care+N+Cure+Multi-Speciality+Dental+Centre",
      medicalSpecialty: "Dentistry",
      availableService: [
        { "@type": "MedicalProcedure", name: "Teeth Cleaning" },
        { "@type": "MedicalProcedure", name: "Root Canal Treatment" },
        { "@type": "MedicalProcedure", name: "Dental Implants" },
        { "@type": "MedicalProcedure", name: "Braces & Aligners" },
        { "@type": "MedicalProcedure", name: "Cosmetic Dentistry" },
      ],
      sameAs: [
        "https://www.google.com/maps/place/Care+N+Cure+Multi-Speciality+Dental+Centre",
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Is the dental treatment painful at Care N Cure Chennai?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Most modern dental procedures at Care N Cure in Puzhal, Chennai are virtually painless. We use advanced local anaesthesia and sedation dentistry for anxious patients.",
          },
        },
        {
          "@type": "Question",
          name: "How much does dental treatment cost in Chennai?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Care N Cure Dental Centre offers affordable dental treatments in Chennai. Contact us at 080563 90607 for a free consultation and personalised quote for root canal, implants, or braces.",
          },
        },
        {
          "@type": "Question",
          name: "Is root canal treatment painful in Puzhal Chennai?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Root canal treatment at Care N Cure in Puzhal, Chennai is virtually pain-free. We use advanced local anaesthesia and modern rotary techniques to ensure maximum comfort.",
          },
        },
        {
          "@type": "Question",
          name: "What are the working hours of Care N Cure Dental Centre?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Care N Cure Dental Centre in Puzhal is open Monday to Saturday from 10 AM to 2:30 PM and 4:30 PM to 9 PM. On Sundays we are open from 10 AM to 2 PM. Call 080563 90607.",
          },
        },
        {
          "@type": "Question",
          name: "How often should I visit a dentist in Chennai?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We recommend a dental check-up every 6 months for most patients at our Puzhal dental clinic. Those with gum disease or ongoing issues may need more frequent visits.",
          },
        },
        {
          "@type": "Question",
          name: "Where is Care N Cure Dental Centre located?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Care N Cure Multi-Speciality Dental Centre is located at 1st Floor, 31F, GNT Road, Anna Memorial Nagar, Puzhal, Chennai, Tamil Nadu 600066.",
          },
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Care N Cure Multi-Speciality Dental Centre",
      description: "Best Dental Clinic in Puzhal, Chennai",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-white text-neutral-900">
        {children}
      </body>
    </html>
  );
}
