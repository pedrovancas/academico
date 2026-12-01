import { EB_Garamond, Merriweather } from "next/font/google";

// Serifada da home em azul e creme e da página Biografia.
export const garamond = EB_Garamond({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  display: "swap",
});

// Serifada usada na apresentação da home (títulos longos e texto corrido).
export const serif = Merriweather({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  style: ["normal", "italic"],
  display: "swap",
});
