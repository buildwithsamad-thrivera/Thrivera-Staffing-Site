import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.shortName,
    description: siteConfig.description,
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    prefer_related_applications: false,
    lang: "en",
    dir: "ltr",
    categories: ["business", "productivity", "human-resources"],
    icons: [
      {
        src: "/web-app-manifest-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/web-app-manifest-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/web-app-manifest-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/web-app-manifest-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
    shortcuts: [
      {
        name: "Services",
        short_name: "Services",
        description: "Explore our staffing and workforce solutions",
        url: "/services",
      },
      {
        name: "Careers",
        short_name: "Careers",
        description: "Browse open roles and apply",
        url: "/careers",
      },
      {
        name: "Contact Us",
        short_name: "Contact",
        description: "Get in touch with our staffing team",
        url: "/contact",
      },
    ],
  };
}
