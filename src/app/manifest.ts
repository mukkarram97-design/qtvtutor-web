import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "QTV Tutor",
    short_name: "QTV",
    description: "One-to-one live Quran classes for every age.",
    start_url: "/",
    display: "standalone",
    theme_color: "#035031",
    background_color: "#0c2e25",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
