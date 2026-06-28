import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Min Kim | Portfolio",
  description: "김민의 개인 포트폴리오 — Full Stack Developer 전문가",
  keywords: ["portfolio", "developer", "frontend", "react", "next.js", "typescript"],
  openGraph: {
    title: "Min Kim | Portfolio",
    description: "김민의 개인 포트폴리오 — Full Stack Developer 전문가",
    url: "https://minkim.dev",
    siteName: "Min Kim Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Min Kim | Portfolio",
    description: "김민의 개인 포트폴리오 — Full Stack Developer 전문가",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="ko"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Prevent flash of unstyled theme */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme')||'light';document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-base text-base">{children}</body>
    </html>
  );
}
