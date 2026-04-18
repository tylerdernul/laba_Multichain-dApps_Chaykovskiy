import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Multichain dApp Lab",
  description: "Учебный проект на Next.js и viem",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
