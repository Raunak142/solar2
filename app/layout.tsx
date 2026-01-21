import type { Metadata } from "next";
import { Inter, Karma } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const karma = Karma({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-karma",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Energy Max",
  description: "Solar and renewable energy solutions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${karma.variable} antialiased font-sans`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
