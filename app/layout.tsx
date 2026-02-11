import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SBL Expert Program | Purvik Sharma",
  description: "Join the SBL Expert Program. Build a CEO-level network, get LinkedIn Premium, earn a monthly stipend, and supercharge your career.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700,900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-blue-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
