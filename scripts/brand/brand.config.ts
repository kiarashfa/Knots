import type { BrandConfig } from "./brand.ts";

/**
 * Social card of Knots Made Easy: the one image used for link previews and for the GitHub social preview.
 * Edit the values below and run `npm run brand`; the layout itself is in brand.ts.
 * Paths are relative to the folder that holds `public/`.
 */
export default {
  name: "Knots Made Easy",
  // The wordmark as HTML. The families are the ones listed in `fonts`; an accent word is a coloured span.
  wordmark: `<span style="font-family:'Schibsted Grotesk';font-weight:750;letter-spacing:-.02em">Knots <span style="color:#e6c48f;font-weight:550">made easy</span></span>`,
  wordmarkSize: 120,
  // One short creative line, specific to this project.
  line: "Watch each knot tie itself.",
  background: "#101318",
  // Accent: rules, diamonds, first glow and most lights. Secondary: second glow and some lights.
  primary: "#e6c48f",
  secondary: "#2f5fb3",
  // The icon tile shown on the card.
  icon: "public/icon-512.png",
  bodyFont: "Schibsted Grotesk",
  fonts: [
    {
      family: "Schibsted Grotesk",
      file: "scripts/brand/fonts/schibsted-grotesk-latin-wght-normal.woff2",
      weight: "400 900",
    },
  ],
  output: "public/og-image.jpg",
} satisfies BrandConfig;
