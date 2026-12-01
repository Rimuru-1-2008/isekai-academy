import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ISEKAI ACADEMY | Living Anime Study Companion",
  description: "A cinematic visual-novel study companion featuring Captain Levi Ackerman.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-void text-zinc-100 min-h-screen overflow-hidden selection:bg-gold/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
