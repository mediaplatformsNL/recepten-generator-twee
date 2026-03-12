import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Navbar } from "@/components/navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Recepten AI",
  description: "Ontwerp voor home, chat, profiel, login en favorieten.",
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="nl">
      <body className="antialiased">
        <Navbar />
        <main className="mx-auto min-h-[calc(100vh-72px)] w-full max-w-6xl px-6 py-10">
          {children}
        </main>
      </body>
    </html>
  );
}
