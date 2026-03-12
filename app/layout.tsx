import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Recepten Chat",
  description: "Chat met een AI over recepten op basis van ingrediënten."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body>{children}</body>
    </html>
  );
}
