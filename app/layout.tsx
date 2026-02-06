import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "AstroBlog | Globally Distributed Blogging",
    template: "%s | AstroBlog"
  },
  description: "A production-ready blogging platform with zero downtime, built with Next.js and JAMstack architecture.",
  keywords: ["Next.js", "SSG", "Distributed", "Blog", "Tailwind CSS"],
  authors: [{ name: "Antigravity" }],
  creator: "Antigravity",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://astroblog.vercel.app",
    siteName: "AstroBlog",
    title: "AstroBlog | Globally Distributed Blogging",
    description: "Production-ready blogging platform with zero downtime.",
    images: [{ url: "/og-image.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AstroBlog | Globally Distributed Blogging",
    description: "Production-ready blogging platform with zero downtime.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <Header />
        <main className="flex-1 container mx-auto px-4 md:px-8 py-12 max-w-5xl">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
