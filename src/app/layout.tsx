import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kushagrakrishna.dev"),
  title: {
    default: "Kushagra Krishna | Frontend Engineer",
    template: "%s | Kushagra Krishna",
  },
  description:
    "Frontend Engineer with 3+ years of experience building scalable SaaS applications using React, Next.js, and TypeScript. Experienced in RBAC systems, CMS platforms, and performance-optimized web solutions.",
  keywords: [
    "Kushagra Krishna",
    "Frontend Engineer",
    "React Developer",
    "Next.js Developer",
    "TypeScript",
    "SaaS",
    "CMS",
    "RBAC",
    "Software Developer",
    "India",
    "Levo",
    "The Internet Folks",
  ],
  authors: [{ name: "Kushagra Krishna" }],
  creator: "Kushagra Krishna",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://kushagrakrishna.dev",
    title: "Kushagra Krishna | Frontend Engineer",
    description:
      "Building Scalable SaaS & Performance-Optimized Web Solutions. 3+ years crafting production-grade frontend systems.",
    siteName: "Kushagra Krishna Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kushagra Krishna | Frontend Engineer",
    description:
      "Building Scalable SaaS & Performance-Optimized Web Solutions. React, Next.js, TypeScript specialist.",
    creator: "@kushagrakrish",
  },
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
