import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { profile } from "@/content/profile";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: profile.shortName,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#09090b",
    theme_color: "#09090b",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/images/icon-192.png", type: "image/png", sizes: "192x192" },
      { src: "/images/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
  };
}
