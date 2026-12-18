import type { MetadataRoute } from "next";
import { SITE } from "@/lib/content";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: SITE.name,
    description: SITE.description,
    start_url: "/",
    display: "standalone",
    background_color: "#111111",
    theme_color: "#111111",
    lang: "ru",
    icons: [
      { src: "/favicon192.png", sizes: "192x192", type: "image/png" },
      { src: "/favicon512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
