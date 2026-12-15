import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Tasty Journal — Delicious Recipes",
    template: "%s | Tasty Journal",
  },
  description:
    "Discover delicious recipes, cooking inspiration and food ideas for every day.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk">
      <body>{children}</body>
    </html>
  );
}