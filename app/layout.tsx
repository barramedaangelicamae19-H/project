import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Posts App",
  description: "A simple posts app built with Next.js and Prisma",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-transparent text-slate-50 font-sans">
        <div className="min-h-full bg-transparent">
          <header className="border-b border-white/10 bg-white/10 backdrop-blur-xl text-white">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
              <Link href="/" className="text-lg font-semibold tracking-tight text-white">
                Posts App
              </Link>
              <nav className="flex items-center gap-4 text-sm font-medium text-white/90">
                <Link href="/" className="hover:text-white">
                  Posts
                </Link>
                <Link href="/posts/drafts" className="hover:text-white">
                  Drafts
                </Link>
                <Link
                  href="/posts/create"
                  className="rounded-full border border-white/30 bg-white/10 px-4 py-2 text-white transition hover:bg-white/20 hover:text-white"
                >
                  Add Post
                </Link>
              </nav>
            </div>
          </header>
          <main className="mx-auto w-full max-w-5xl px-6 py-10">{children}</main>
        </div>
      </body>
    </html>
  );
}
