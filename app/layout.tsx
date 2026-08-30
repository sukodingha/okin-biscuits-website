import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Okin Biscuits — The Taste of Legend Is Back",
  description:
    "Okin Biscuits, Nigeria's iconic biscuit brand, is back. Made in Ijagbo, Kwara State since 1980.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
