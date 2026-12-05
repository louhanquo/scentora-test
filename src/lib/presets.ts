export const MAX_BEADS = 7;
export const FAMILIES: Record<string, { label: string; scent: string; notes: string; swatch: string }> = {
  gray: { label: "Smoke & Stone", scent: "Smoked Cedar", notes: "Cedarwood · Vetiver · Soft Musk", swatch: "#9aa3a0" },
  blue: { label: "Sea & Sky", scent: "Sea Breeze", notes: "Sea Salt · Bergamot · White Tea", swatch: "#6ea0d4" },
  red: { label: "Rose & Blush", scent: "Rose Petal", notes: "Damask Rose · Peony · Pink Pepper", swatch: "#e07a8a" },
  yellow: { label: "Honey & Citrus", scent: "Golden Hour", notes: "Neroli · Honey · Lemon Zest", swatch: "#e0b04a" },
  green: { label: "Garden & Moss", scent: "Green Tea & Sage", notes: "Green Tea · Sage · Fig Leaf", swatch: "#4f9a6d" },
  purple: { label: "Lavender Dusk", scent: "Lavender Dusk", notes: "Lavender · Iris · Violet Leaf", swatch: "#9b84c9" },
  neutral: { label: "Amber & Vanilla", scent: "Amber Vanilla", notes: "Vanilla Bean · Amber · Sandalwood", swatch: "#b48a62" },
};
export const PRESETS = [
  { id: "milky", name: "Milky Pastels", band: "polished-silver", blurb: "Soft rose, lilac and cream for a gentle, floral day.", beads: ["blush", "lavender", "vanilla", "mint", "rose", "butter", "taupe"] },
  { id: "earth", name: "Earth Tones", band: "polished-silver", blurb: "Amber, olive and stone. Warm, grounded and woody.", beads: ["amber", "olive", "ivory", "citrine", "sand", "crystal", "moss"] },
  { id: "modern", name: "Modern Unisex", band: "polished-silver", blurb: "Deep greens and cool greys with a quiet, clean finish.", beads: ["opal", "emerald", "denim", "smoke", "vanilla", "forest", "jade"] },
  { id: "soft", name: "Soft Translucent", band: "polished-silver", blurb: "Glassy pastels that catch the light and feel airy.", beads: ["wisteria", "aqua", "cotton-candy", "opal", "ice-blue", "cherry-blossom", "violet"] },
];
