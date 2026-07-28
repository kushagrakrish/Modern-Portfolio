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
  metadataBase: new URL("https://dishasorathiya.dev"),
  title: {
    default: "Disha Sorathiya | UI/UX Designer",
    template: "%s | Disha Sorathiya",
  },
  description:
    "UI/UX Designer with 1+ year of experience designing interfaces for web and mobile products. Proficient in end-to-end design — from user research and wireframing to prototyping and developer handoff using Figma.",
  keywords: [
    "Disha Sorathiya",
    "UI/UX Designer",
    "Figma",
    "User Research",
    "Wireframing",
    "Prototyping",
    "Design Systems",
    "Mobile UI",
    "Web Design",
    "UX Portfolio",
    "Indore",
    "Hiteshi Infotech",
  ],
  authors: [{ name: "Disha Sorathiya" }],
  creator: "Disha Sorathiya",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://dishasorathiya.dev",
    title: "Disha Sorathiya | UI/UX Designer",
    description:
      "Crafting Human-Centered Experiences. 1+ year designing web & mobile products end-to-end in Figma.",
    siteName: "Disha Sorathiya Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Disha Sorathiya | UI/UX Designer",
    description:
      "Crafting Human-Centered Experiences. Figma, Design Systems, User Research.",
    creator: "@dishasorathiya",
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
