import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Recepten Generator",
  description: "AI recepten tegen voedselverspilling",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body>
        <header
          style={{
            borderBottom: "1px solid #e2e8f0",
            background: "#fff",
          }}
        >
          <nav
            style={{
              maxWidth: 960,
              margin: "0 auto",
              padding: "1rem",
              display: "flex",
              gap: "1rem",
              alignItems: "center",
            }}
          >
            <Link href="/" style={{ textDecoration: "none", fontWeight: 700 }}>
              Recepten Generator
            </Link>
            <Link href="/profile" style={{ textDecoration: "none", color: "#2563eb" }}>
              Profiel
            </Link>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
