import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ten Billion Vault",
  description: "Daily routine and SEO keyword vault",
  manifest: "/manifest.json"
};

export const viewport: Viewport = {
  themeColor: "#101820"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
