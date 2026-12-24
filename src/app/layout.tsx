import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "A Little Christmas For You",
  description: "A little Christmas world made with love.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
