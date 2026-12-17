export const WHATSAPP_DISPLAY = "+91 97165 79589";
export const WHATSAPP_DIGITS = "919716579589";

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(message)}`;
}

export const HQ_ADDRESS = {
  company: "Thrivera Staffing Services Pvt. Ltd.",
  building: "DLF Corporate Greens",
  suite: "1701-02, Tower-1, Sector-74A",
  cityLine: "Gurugram 122004, Haryana",
  city: "Gurugram",
  region: "Haryana",
  postalCode: "122004",
  country: "IN",
  hours: "Mon–Sat · 9:30 am – 7:00 pm IST",
  phoneDisplay: "+91 0124 5180939",
  phoneHref: "tel:+9101245180939",
  email: "info@thrivera.in",
  mapsUrl:
    "https://maps.google.com/?q=DLF+Corporate+Greens,+Sector+74A,+Gurugram,+Haryana",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=DLF+Corporate+Greens,+Sector+74A,+Gurugram,+Haryana&t=&z=15&ie=UTF8&iwloc=&output=embed",
} as const;

export const siteConfig = {
  name: "Thrivera Staffing Services",
  legalName: "Thrivera Staffing Services Private Limited",
  shortName: "Thrivera",
  description:
    "PAN-India recruitment, staffing, payroll management and statutory compliance for enterprises. Serving Indian and MNC clients since 2018.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://thrivera.in").replace(/\/+$/, ""),
  themeColor: "#0c1f4a",
  whatsappDisplay: WHATSAPP_DISPLAY,
  whatsappDigits: WHATSAPP_DIGITS,
  hq: HQ_ADDRESS,
} as const;
