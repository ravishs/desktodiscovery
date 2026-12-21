import type { Metadata } from "next";
import { cookies } from "next/headers";
import "./globals.css";
import Navbar from "@/components/Navbar";
import AccessPage from "@/app/access/page";
import { COOKIE_NAME, hasValidAccessToken } from "@/lib/access";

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
  const cookieStore = await cookies();
  const isAuthorized = await hasValidAccessToken(
    cookieStore.get(COOKIE_NAME)?.value,
  );

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const savedTheme = localStorage.getItem("atlas-theme");
                const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
                document.documentElement.classList.toggle(
                  "dark",
                  savedTheme === "dark" ||
                    (savedTheme !== "light" && prefersDark)
                );
              } catch {}
            `,
          }}
        />
      </head>
      <body className="font-sans antialiased">
        {isAuthorized ? (
          <>
            <Navbar />
            <div className="min-h-[calc(100vh-65px)]">{children}</div>
          </>
        ) : (
          <AccessPage />
        )}
      </body>
    </html>
  );
}
