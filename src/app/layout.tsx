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
  title: "Neeraj Fitness | AI-Powered Premium Gym & Fitness Platform",
  description:
    "Transform your body and mind with Neeraj Fitness — the next-generation AI-powered gym platform. Personalized workouts, smart diet plans, expert trainers, and cutting-edge technology for your ultimate fitness journey.",
  keywords: [
    "Best Gym Website",
    "Fitness Training AI",
    "Workout Plans Online",
    "AI Fitness Platform",
    "Personal Training",
    "Gym Near Me",
    "Neeraj Fitness",
  ],
  authors: [{ name: "Neeraj Fitness" }],
  creator: "Neeraj Fitness",
  openGraph: {
    title: "Neeraj Fitness | AI-Powered Premium Gym & Fitness Platform",
    description:
      "Transform your body and mind with cutting-edge AI technology. Personalized workouts, smart diet plans, and world-class trainers.",
    url: "https://neerajfitness.com",
    siteName: "Neeraj Fitness",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Neeraj Fitness | AI-Powered Premium Gym",
    description:
      "The future of fitness is here. AI workouts, smart nutrition, expert guidance.",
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
              description:
                "AI-powered premium gym and fitness platform",
              url: "https://neerajfitness.com",
              telephone: "+919876543210",
              address: {
                "@type": "PostalAddress",
                addressLocality: "New Delhi",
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
