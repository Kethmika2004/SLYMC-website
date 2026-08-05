import type { Metadata } from "next";
import { Playfair_Display, Crimson_Text, Geist_Mono } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const crimson = Crimson_Text({
  variable: "--font-crimson",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SLYMC | Sri Lanka Youth Mathematics Challenge",
  description:
    "The inaugural nationwide mathematics competition by the Mathematics Society, University of Moratuwa. Discover the brightest mathematical minds in Sri Lanka.",
  keywords: [
    "SLYMC",
    "Mathematics Competition",
    "Sri Lanka",
    "University of Moratuwa",
    "Math Challenge",
  ],
  icons: {
    icon: "/images/slymc-logo.png",
  },
  openGraph: {
    title: "SLYMC | Sri Lanka Youth Mathematics Challenge",
    description:
      "The inaugural nationwide mathematics competition. Rs. 75,000+ prize pool. Open to all young mathematicians.",
    type: "website",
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
        className={`${playfair.variable} ${crimson.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}
