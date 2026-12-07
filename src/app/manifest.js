import { DEFAULT_DESCRIPTION, SITE_NAME } from "@/config/seo";

export default function manifest() {
  return {
    name: SITE_NAME,
    short_name: "Helix",
    description: DEFAULT_DESCRIPTION,
    start_url: "/",
    display: "standalone",
    background_color: "#050505",
    theme_color: "#050505",
    icons: [
      {
        src: "/helix-logo.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
