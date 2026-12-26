import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Yérima Na'ari",
    short_name: "Yérima Na'ari",
    description: "Éveiller les consciences du Grand Nord : e-book, accompagnement et communauté.",
    start_url: "/?source=pwa",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#fbf7f1",
    theme_color: "#105D73",
    lang: "fr",
    categories: ["education", "books"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [{ name: "S'inscrire", url: "/inscription", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] }],
  };
}
