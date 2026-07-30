import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Lumen – Your money, cleared automatically",
    template: "%s | Lumen",
  },
  description:
    "Lumen finds unused subscriptions, overpriced services and administrative waste — then takes action so you don’t have to. Start saving in minutes.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://lumen.app"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
