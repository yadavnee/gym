import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Neeraj Fitness | Gym & Training Platform by Neeraj Yadav",
  description:
    "Full-stack fitness and workout tracking web platform built by Neeraj Yadav with structured training programs, diet plans, transformation showcases, and member dashboards.",
  keywords: [
    "Fitness Platform",
    "Workout Plans",
    "Nutrition Tracker",
    "Strength Training",
    "Neeraj Fitness",
    "Neeraj Yadav",
  ],
  authors: [{ name: "Neeraj Yadav", url: "https://github.com/yadavnee" }],
  creator: "Neeraj Yadav",
  openGraph: {
    title: "Neeraj Fitness | Gym & Training Platform",
    description:
      "Full-stack fitness platform with structured workouts, nutrition coaching, and trainer profiles by Neeraj Yadav.",
    url: "https://github.com/yadavnee/gym",
    siteName: "Neeraj Fitness",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Neeraj Fitness | Gym & Training Platform",
    description:
      "Structured workout plans, nutrition coaching, and member analytics built by Neeraj Yadav.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${inter.variable} ${outfit.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "HealthClub",
              name: "Neeraj Fitness",
              description: "Full-stack gym and workout platform built by Neeraj Yadav",
              url: "https://github.com/yadavnee/gym",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Mumbai",
                addressRegion: "Maharashtra",
                addressCountry: "IN",
              },
              openingHours: "Mo-Sa 05:00-23:00, Su 07:00-21:00",
              priceRange: "₹₹",
            }),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
