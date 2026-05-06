import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AAGHAZ",
  description: "Online Urdu learning classes",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}