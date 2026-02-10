import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KYC Investment - Drake Financial Ltd.",
  description: "Know Your Client application for Drake Financial Ltd.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
