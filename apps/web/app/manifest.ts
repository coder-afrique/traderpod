import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Trader's Pod MVP",
    short_name: "TraderPod",
    description: "Discipline enforcement mirror for traders",
    start_url: "/",
    display: "standalone",
    background_color: "#060814",
    theme_color: "#060814",
    icons: [
      {
        src: "/icons/icon-192.svg",
        sizes: "192x192",
        type: "image/svg+xml"
      },
      {
        src: "/icons/icon-512.svg",
        sizes: "512x512",
        type: "image/svg+xml"
      }
    ]
  };
}
