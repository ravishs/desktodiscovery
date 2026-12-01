import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { cookies } from "next/headers";
import "./globals.css";
import Navbar from "@/components/Navbar";
import AccessPage from "@/app/access/page";
import { COOKIE_NAME, hasValidAccessToken } from "@/lib/access";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sowmya Shree | Global Mobility Leader & Avid Traveller",
  description:
    "Executive profile of Sowmya Shree, Global Mobility Leader & Avid Traveller, paired with Desktodiscovery’s interactive 2013–2026 travel atlas and DIY Arts showcase.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = cookies();
  const isAuthorized = await hasValidAccessToken(
    cookieStore.get(COOKIE_NAME)?.value,
  );

  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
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
