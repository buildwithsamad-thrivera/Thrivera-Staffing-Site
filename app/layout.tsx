import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  weight: ["500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://thrivera.in"),
  title: {
    default: "Thrivera Staffing Services — Enterprise Workforce Solutions",
    template: "%s · Thrivera Staffing Services",
  },
  description:
    "PAN-India recruitment, staffing, payroll management and statutory compliance for enterprises. 14+ years serving Indian and MNC clients.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${interTight.variable}`}>
      <body>{children}</body>
    </html>
  );
}