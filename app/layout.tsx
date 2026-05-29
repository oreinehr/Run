import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RUN",
  description: "No one's gonna run for you.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-cream text-blue">{children}</body>
    </html>
  );
}
