import "./globals.css";
import type { Metadata } from "next";
import { Nav } from "../components/Nav";

export const metadata: Metadata = {
  title: "Career One Stop | AI-Powered Remote Jobs",
  description: "Global remote job discovery with freshness verification, trusted sources, and AI-powered candidate fit insights."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main className="mx-auto w-full max-w-6xl px-6 pb-20">{children}</main>
      </body>
    </html>
  );
}
