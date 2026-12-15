import type { Metadata } from "next";
import { Noto_Sans } from "next/font/google";
import "./globals.css";

const notoSans = Noto_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-noto-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://thrivera.in"),
  title: {
    default: "Thrivera Staffing Services — Enterprise Workforce Solutions",
    template: "%s · Thrivera Staffing Services",
  },
  description:
    "PAN-India recruitment, staffing, payroll management and statutory compliance for enterprises. Serving Indian and MNC clients since 2018.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={notoSans.variable}>
      <body className="bg-surface-page text-ink font-sans antialiased">{children}</body>
    </html>
  );
}