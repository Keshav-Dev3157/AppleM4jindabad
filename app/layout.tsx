import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SBL Experts | Personalized Invitation",
  description: "Join the elite network of SBL Experts. Leverage your professional authority and build a global CEO network.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} antialiased selection:bg-accent selection:text-white`}
      >
        {children}
      </body>
    </html>
  );
}
