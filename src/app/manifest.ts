import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Status Bath and Kitchen",
    short_name: "Status",
    description:
      "Bespoke modular kitchens, WAW System Aluminium windows, Ambiiance uPVC windows, custom wardrobes, doors, glass railings, built-in appliances, and Meshworkz insect blinds serving Siliguri, North Bengal & Sikkim.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      {
        src: "/images/status-kw-icon-orange.png",
        sizes: "64x64",
        type: "image/png",
      },
      {
        src: "/images/status-kw-apple-icon-orange.png",
        sizes: "180x180",
        type: "image/png",
      },
      {
        src: "/images/status-bk-icon.png",
        sizes: "256x256",
        type: "image/png",
      },
    ],
  };
}

