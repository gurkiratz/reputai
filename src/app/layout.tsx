import type { Metadata } from "next";
import { Candal, Lato } from "next/font/google";
import "./globals.css";
import { AppTheme } from "@/components/AppTheme";

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-lato",
  display: "swap",
});

const candal = Candal({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-candal",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ReputAI",
  description: "AI review operations platform for multi-location dental groups.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // data-theme="light" is set on the server so the first paint is already white
    // (the Theme provider would otherwise only sync it after hydration).
    <html lang="en" data-theme="light" data-astryx-theme="reputai" className={`${lato.variable} ${candal.variable}`}>
      <body>
        <AppTheme>{children}</AppTheme>
      </body>
    </html>
  );
}
