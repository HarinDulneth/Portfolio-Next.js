import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Harin Dulneth",
    short_name: "Harin Dulneth",
    description: "Harin Dulneth's portfolio",
    start_url: "/",
    display: "standalone",
    background_color: "#0f172a",
    theme_color: "#0f172a",
    icons: [
      {
        src: "/favicon/harin-mark-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/favicon/harin-mark-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        // Edge to edge, with the mark inside the safe zone, for Android's round and squircle icons
        src: "/favicon/harin-mark-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}