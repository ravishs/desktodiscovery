import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://desktodiscovery.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Sowmya Shree | Global Mobility Leader & Avid Traveller",
  description:
    "Executive profile of Sowmya Shree, Global Mobility Leader & Avid Traveller, paired with Desktodiscovery’s interactive 2013–2026 travel atlas and DIY Arts showcase.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Desktodiscovery",
    title: "Sowmya Shree | Global Mobility Leader & Avid Traveller",
    description:
      "Explore Sowmya Shree’s global mobility career, travel history across 34 countries, and creative interests.",
    url: "/",
    images: [
      {
        url: "/sowmya.jpeg",
        width: 200,
        height: 200,
        alt: "Sowmya Shree",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sowmya Shree | Global Mobility Leader & Avid Traveller",
    description:
      "Explore Sowmya Shree’s global mobility career, travel history, and creative interests.",
    images: ["/sowmya.jpeg"],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
        <Navbar />
        <div className="min-h-[calc(100vh-65px)]">{children}</div>
      </body>
    </html>
  );
}
