import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Ignite Academy",
  description: "Modern learning, bold and inspiring",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-black text-white">
        <header className="border-b border-gray-800">
          <nav className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4 text-sm">
            <h1 className="font-bold text-xl text-yellow-400">Ignite</h1>
            <Link href="/" className="hover:text-yellow-400">Home</Link>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
