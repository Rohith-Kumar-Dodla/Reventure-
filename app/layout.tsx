import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ReVenture - Collaborate and Survive",
  description: "The collaboration platform for early-stage founders. Find complementary startups and grow together.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased text-navy bg-light-gray min-h-screen`}>
        {children}
      </body>
    </html>
  );
}
