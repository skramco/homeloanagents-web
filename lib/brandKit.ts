/**
 * Brand kit manifest: every HomeLoanAgents logo file, its PNG renditions,
 * the favicon set, colors and fonts. Drives the hidden /brand-kit page and
 * scripts/build-brand-pngs.ts (which renders the PNGs from the SVG masters).
 */

export const BRAND_SITE_ORIGIN = "https://homeloanagents.com";

export type LogoKind = "lockup" | "icon" | "wordmark";
export type LogoVariant = "color" | "reversed" | "mono" | "mono-white";

export type LogoFamily = {
  kind: LogoKind;
  title: string;
  description: string;
  /** PNG sizes: square edge for icons, width in px for lockups and wordmarks. */
  pngSizes: number[];
  variants: { variant: LogoVariant; label: string; onDark: boolean; note?: string }[];
};

export const LOGO_FAMILIES: LogoFamily[] = [
  {
    kind: "lockup",
    title: "Primary lockup",
    description: "Icon plus wordmark. The default logo for most uses.",
    pngSizes: [320, 640, 1280, 2560],
    variants: [
      { variant: "color", label: "Color", onDark: false, note: "On light backgrounds" },
      { variant: "reversed", label: "Reversed", onDark: true, note: "On dark or emerald backgrounds" },
      { variant: "mono", label: "Mono ink", onDark: false, note: "One color, ink" },
      { variant: "mono-white", label: "Mono white", onDark: true, note: "One color, white" },
    ],
  },
  {
    kind: "icon",
    title: "Icon",
    description: "The badge alone. Use for avatars, app icons and tight spaces.",
    pngSizes: [32, 64, 128, 256, 512, 1024],
    variants: [
      { variant: "color", label: "Color", onDark: false, note: "Works on light and dark" },
      { variant: "mono", label: "Mono emerald", onDark: false, note: "One color, emerald" },
      { variant: "mono-white", label: "Mono white", onDark: true, note: "One color, white" },
    ],
  },
  {
    kind: "wordmark",
    title: "Wordmark",
    description: "The name alone, for when the icon already appears nearby.",
    pngSizes: [320, 640, 1280, 2560],
    variants: [
      { variant: "color", label: "Color", onDark: false, note: "On light backgrounds" },
      { variant: "reversed", label: "Reversed", onDark: true, note: "On dark or emerald backgrounds" },
      { variant: "mono", label: "Mono ink", onDark: false, note: "One color, ink" },
      { variant: "mono-white", label: "Mono white", onDark: true, note: "One color, white" },
    ],
  },
];

export function logoSvgPath(kind: LogoKind, variant: LogoVariant) {
  return `/brand/homeloanagents-${kind}-${variant}.svg`;
}

export function logoPngPath(kind: LogoKind, variant: LogoVariant, size: number) {
  return `/brand/png/homeloanagents-${kind}-${variant}-${size}.png`;
}

/** Square icon on a solid white ground, for social profiles that don't keep transparency. */
export const AVATAR_SIZES = [400, 1024];
export function avatarPngPath(size: number) {
  return `/brand/png/homeloanagents-avatar-${size}.png`;
}

export const ICON_FILES: { path: string; label: string; detail: string }[] = [
  { path: "/favicon.ico", label: "favicon.ico", detail: "16, 32 and 48 px in one file" },
  { path: "/apple-touch-icon.png", label: "Apple touch icon", detail: "180 × 180 PNG" },
  { path: "/icon-512.png", label: "App icon", detail: "512 × 512 PNG" },
];

export type Swatch = { name: string; hex: string; token: string; use?: string };

export const COLOR_GROUPS: { title: string; description: string; swatches: Swatch[] }[] = [
  {
    title: "Brand colors",
    description: "The three colors in the logo. Do not change these.",
    swatches: [
      { name: "Emerald", hex: "#007A51", token: "--brand-emerald", use: "Badge, “Agents”, primary actions" },
      { name: "Ink", hex: "#0B0D12", token: "--brand-ink", use: "“HomeLoan”, headings" },
      { name: "Door mint", hex: "#B8F6D5", token: "--brand-door", use: "The door dot in the icon" },
    ],
  },
  {
    title: "Emerald scale",
    description: "600 is the brand emerald.",
    swatches: [
      { name: "Emerald 50", hex: "#EEFBF4", token: "--emerald-50" },
      { name: "Emerald 100", hex: "#DDF7EA", token: "--emerald-100" },
      { name: "Emerald 200", hex: "#B8F6D5", token: "--emerald-200" },
      { name: "Emerald 300", hex: "#7FE3B3", token: "--emerald-300" },
      { name: "Emerald 400", hex: "#3CC98A", token: "--emerald-400" },
      { name: "Emerald 500", hex: "#12A06A", token: "--emerald-500" },
      { name: "Emerald 600", hex: "#007A51", token: "--emerald-600" },
      { name: "Emerald 700", hex: "#006443", token: "--emerald-700" },
      { name: "Emerald 800", hex: "#004D34", token: "--emerald-800" },
      { name: "Emerald 900", hex: "#023826", token: "--emerald-900" },
      { name: "Emerald 950", hex: "#01241A", token: "--emerald-950" },
    ],
  },
  {
    title: "Ink neutrals",
    description: "Cool neutrals for text, lines and surfaces.",
    swatches: [
      { name: "Ink 900", hex: "#0B0D12", token: "--ink-900" },
      { name: "Ink 800", hex: "#1A1E27", token: "--ink-800" },
      { name: "Ink 700", hex: "#2C323D", token: "--ink-700" },
      { name: "Ink 600", hex: "#474F5C", token: "--ink-600" },
      { name: "Ink 500", hex: "#626B79", token: "--ink-500" },
      { name: "Ink 400", hex: "#8C94A1", token: "--ink-400" },
      { name: "Ink 300", hex: "#C3C8D0", token: "--ink-300" },
      { name: "Ink 200", hex: "#E3E6EA", token: "--ink-200" },
      { name: "Ink 100", hex: "#F1F3F5", token: "--ink-100" },
    ],
  },
  {
    title: "Warm neutrals",
    description: "Cream and paper grounds.",
    swatches: [
      { name: "Paper", hex: "#FBF9F4", token: "--paper", use: "Default page background" },
      { name: "Cream 100", hex: "#F6F1E7", token: "--cream-100" },
      { name: "Cream 200", hex: "#EFE8DA", token: "--cream-200" },
      { name: "Cream 300", hex: "#E6DDCB", token: "--cream-300" },
      { name: "White", hex: "#FFFFFF", token: "--white" },
    ],
  },
  {
    title: "Signal",
    description: "Used sparingly for status and highlights.",
    swatches: [
      { name: "Amber 500", hex: "#E2A33B", token: "--amber-500" },
      { name: "Amber 100", hex: "#FBF0DA", token: "--amber-100" },
      { name: "Info 600", hex: "#2F6FDB", token: "--info-600" },
    ],
  },
];

export const FONTS: {
  name: string;
  role: string;
  cssVar: string;
  sample: string;
  weights: string;
  files: string[];
  source: string;
}[] = [
  {
    name: "Inter Tight",
    role: "Primary typeface for UI, headings and body",
    cssVar: "var(--font-inter-tight)",
    sample: "Where mortgage intelligence meets super intelligence.",
    weights: "400, 500, 600, 700",
    files: [
      "/fonts/inter-tight-latin-400-normal.woff2",
      "/fonts/inter-tight-latin-500-normal.woff2",
      "/fonts/inter-tight-latin-600-normal.woff2",
      "/fonts/inter-tight-latin-700-normal.woff2",
    ],
    source: "https://fonts.google.com/specimen/Inter+Tight",
  },
  {
    name: "Fraunces",
    role: "Editorial accents only",
    cssVar: "var(--font-fraunces)",
    sample: "AI agents. Human supervision.",
    weights: "500, 500 italic, 600, 700",
    files: [
      "/fonts/fraunces-latin-500-normal.woff2",
      "/fonts/fraunces-latin-500-italic.woff2",
      "/fonts/fraunces-latin-600-normal.woff2",
      "/fonts/fraunces-latin-700-normal.woff2",
    ],
    source: "https://fonts.google.com/specimen/Fraunces",
  },
  {
    name: "JetBrains Mono",
    role: "Agent and status UI, numbers",
    cssVar: "var(--font-jetbrains-mono)",
    sample: "NMLS #34381 · file status: verified",
    weights: "500, 600, 700",
    files: [
      "/fonts/jetbrains-mono-latin-500-normal.woff2",
      "/fonts/jetbrains-mono-latin-600-normal.woff2",
      "/fonts/jetbrains-mono-latin-700-normal.woff2",
    ],
    source: "https://fonts.google.com/specimen/JetBrains+Mono",
  },
];
