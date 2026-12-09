import localFont from "next/font/local";

// Fonts are bundled with the app so the build never fetches from Google Fonts.
export const fontCairo = localFont({
  src: [{ path: "./fonts/Cairo.woff2", weight: "200 1000", style: "normal" }],
  variable: "--font-cairo",
  display: "swap",
  adjustFontFallback: false,
});

export const fontHeebo = localFont({
  src: [{ path: "./fonts/Heebo.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-heebo",
  display: "swap",
  adjustFontFallback: false,
});

export const fontUbuntu = localFont({
  src: [
    { path: "./fonts/Ubuntu-Light.woff2", weight: "300", style: "normal" },
    { path: "./fonts/Ubuntu-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Ubuntu-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Ubuntu-Bold.woff2", weight: "700", style: "normal" },
  ],
  fallback: ["Cairo", "Heebo"],
  variable: "--font-ubuntu",
  display: "swap",
  adjustFontFallback: false,
});

export function getActiveFontClass(locale: string): string {
  switch (locale) {
    case "he":
      return "font-heebo";
    case "en":
      return "font-ubuntu";
    case "ar":
    default:
      return "font-cairo";
  }
}
