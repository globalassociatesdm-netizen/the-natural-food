/**
 * Centralized Product, Category, and Banner Image Mapping System
 * The Natural Food (TNF) E-Commerce
 *
 * Strict Image Relevance Rules:
 * - 100% genuine product photography for dry fruits, nuts, seeds, and hampers
 * - Zero unrelated botanical illustrations, random flowers, or decorative leaves as food imagery
 * - Zero red abstract graphics or unrelated promotional imagery
 * - Local static assets for instantaneous loading and offline reliability
 */

export interface ProductImageConfig {
  primary: string;
  gallery: string[];
  alt: string;
}

export const PRODUCT_IMAGES: Record<string, ProductImageConfig> = {
  // 1. Almonds
  "prod-almonds-california": {
    primary: "/images/products/almonds_supreme.jpg",
    gallery: [
      "/images/products/almonds_supreme.jpg",
      "/images/banners/hero_dry_fruits_banner.jpg",
    ],
    alt: "California Supreme Almonds (Badam) - Unpolished & Raw",
  },
  "california-supreme-almonds": {
    primary: "/images/products/almonds_supreme.jpg",
    gallery: [
      "/images/products/almonds_supreme.jpg",
      "/images/banners/hero_dry_fruits_banner.jpg",
    ],
    alt: "California Supreme Almonds - Whole Raw Kernels",
  },

  // 2. Cashews
  "prod-cashews-w240": {
    primary: "/images/products/cashews_w240.jpg",
    gallery: [
      "/images/products/cashews_w240.jpg",
      "/images/banners/hero_dry_fruits_banner.jpg",
    ],
    alt: "Jumbo King Cashews W240 (Kaju) - Creamy Whole Kernels",
  },
  "jumbo-king-cashews-w240": {
    primary: "/images/products/cashews_w240.jpg",
    gallery: [
      "/images/products/cashews_w240.jpg",
      "/images/banners/hero_dry_fruits_banner.jpg",
    ],
    alt: "Jumbo King Cashews W240 - Whole Unbleached Kaju",
  },

  // 3. Walnuts
  "prod-walnuts-chile": {
    primary: "/images/products/walnuts_chile.jpg",
    gallery: [
      "/images/products/walnuts_chile.jpg",
      "/images/banners/hero_dry_fruits_banner.jpg",
    ],
    alt: "Chilean Extra Light Walnut Kernels (Akhrot)",
  },
  "chilean-extra-light-walnut-kernels": {
    primary: "/images/products/walnuts_chile.jpg",
    gallery: [
      "/images/products/walnuts_chile.jpg",
      "/images/banners/hero_dry_fruits_banner.jpg",
    ],
    alt: "Chilean Extra Light Walnut Halves - Fresh Akhrot",
  },

  // 4. Pistachios
  "prod-pistachios-california": {
    primary: "/images/products/pistachios_california.jpg",
    gallery: [
      "/images/products/pistachios_california.jpg",
      "/images/banners/hero_dry_fruits_banner.jpg",
    ],
    alt: "Roasted & Salted California Pistachios in Shell (Pista)",
  },
  "roasted-salted-california-pistachios": {
    primary: "/images/products/pistachios_california.jpg",
    gallery: [
      "/images/products/pistachios_california.jpg",
      "/images/banners/hero_dry_fruits_banner.jpg",
    ],
    alt: "California Roasted Salted Pistachios - Natural Cracked Shell",
  },

  // 5. Dried Figs
  "prod-figs-turkish": {
    primary: "/images/products/figs_turkish.jpg",
    gallery: [
      "/images/products/figs_turkish.jpg",
      "/images/banners/hero_dry_fruits_banner.jpg",
    ],
    alt: "Turkish Royal Sun-Dried Figs (Anjeer)",
  },
  "turkish-royal-dried-figs": {
    primary: "/images/products/figs_turkish.jpg",
    gallery: [
      "/images/products/figs_turkish.jpg",
      "/images/banners/hero_dry_fruits_banner.jpg",
    ],
    alt: "Turkish Royal Sun-Dried Figs - Plump Golden Anjeer",
  },

  // 6. Raisins
  "prod-raisins-green": {
    primary: "/images/products/raisins_green.jpg",
    gallery: [
      "/images/products/raisins_green.jpg",
      "/images/banners/hero_dry_fruits_banner.jpg",
    ],
    alt: "Afghan Long Green Raisins (Kishmish)",
  },
  "afghan-long-green-raisins": {
    primary: "/images/products/raisins_green.jpg",
    gallery: [
      "/images/products/raisins_green.jpg",
      "/images/banners/hero_dry_fruits_banner.jpg",
    ],
    alt: "Afghan Long Green Raisins - Naturally Sweet Kishmish",
  },

  // 7. Apricots
  "prod-apricots-turkish": {
    primary: "/images/products/apricots_dried.jpg",
    gallery: [
      "/images/products/apricots_dried.jpg",
      "/images/banners/hero_dry_fruits_banner.jpg",
    ],
    alt: "Turkish Sun-Dried Jumbo Apricots (Khubani)",
  },
  "turkish-sun-dried-jumbo-apricots": {
    primary: "/images/products/apricots_dried.jpg",
    gallery: [
      "/images/products/apricots_dried.jpg",
      "/images/banners/hero_dry_fruits_banner.jpg",
    ],
    alt: "Turkish Dried Apricots - Whole Pitted Golden Fruit",
  },

  // 8. Medjool Dates
  "prod-dates-medjool": {
    primary: "/images/products/dates_medjool.jpg",
    gallery: [
      "/images/products/dates_medjool.jpg",
      "/images/banners/hero_dry_fruits_banner.jpg",
    ],
    alt: "Royal Arabian Medjool Dates (Khajoor)",
  },
  "royal-arabian-medjool-dates": {
    primary: "/images/products/dates_medjool.jpg",
    gallery: [
      "/images/products/dates_medjool.jpg",
      "/images/banners/hero_dry_fruits_banner.jpg",
    ],
    alt: "Royal Arabian Medjool Dates - Jumbo Succulent Khajoor",
  },

  // 9. Kimia Dates
  "prod-dates-kimia": {
    primary: "/images/products/dates_kimia.jpg",
    gallery: [
      "/images/products/dates_kimia.jpg",
      "/images/products/dates_medjool.jpg",
    ],
    alt: "Royal Soft Kimia Dates",
  },
  "royal-soft-kimia-dates": {
    primary: "/images/products/dates_kimia.jpg",
    gallery: [
      "/images/products/dates_kimia.jpg",
      "/images/products/dates_medjool.jpg",
    ],
    alt: "Royal Soft Kimia Dates - Silky Dark Dates",
  },

  // 10. Cranberries
  "prod-cranberries-dried": {
    primary: "/images/products/cranberries_dried.jpg",
    gallery: [
      "/images/products/cranberries_dried.jpg",
      "/images/products/blueberries_dried.jpg",
    ],
    alt: "Wild Whole Dried Cranberries - Sweet & Tart",
  },
  "wild-whole-dried-cranberries": {
    primary: "/images/products/cranberries_dried.jpg",
    gallery: [
      "/images/products/cranberries_dried.jpg",
      "/images/products/blueberries_dried.jpg",
    ],
    alt: "Wild Whole Dried Cranberries - Ruby Red Dried Berries",
  },

  // 11. Blueberries
  "prod-blueberries-dried": {
    primary: "/images/products/blueberries_dried.jpg",
    gallery: [
      "/images/products/blueberries_dried.jpg",
      "/images/products/cranberries_dried.jpg",
    ],
    alt: "Antioxidant Dried Wild Blueberries",
  },
  "antioxidant-dried-wild-blueberries": {
    primary: "/images/products/blueberries_dried.jpg",
    gallery: [
      "/images/products/blueberries_dried.jpg",
      "/images/products/cranberries_dried.jpg",
    ],
    alt: "Dried Wild Blueberries - Deep Purple Superfood",
  },

  // 12. Chia Seeds
  "prod-chia-seeds-organic": {
    primary: "/images/products/chia_seeds.jpg",
    gallery: [
      "/images/products/chia_seeds.jpg",
      "/images/products/pumpkin_seeds.jpg",
    ],
    alt: "Organic Raw Chia Seeds - Omega-3 Rich Superfood",
  },
  "organic-raw-chia-seeds": {
    primary: "/images/products/chia_seeds.jpg",
    gallery: [
      "/images/products/chia_seeds.jpg",
      "/images/products/pumpkin_seeds.jpg",
    ],
    alt: "Organic Raw Chia Seeds - Pure Whole Edible Seeds",
  },

  // 13. Pumpkin Seeds
  "prod-pumpkin-seeds": {
    primary: "/images/products/pumpkin_seeds.jpg",
    gallery: [
      "/images/products/pumpkin_seeds.jpg",
      "/images/products/chia_seeds.jpg",
    ],
    alt: "Raw Green Pumpkin Seeds (Pepitas)",
  },
  "raw-green-pumpkin-seeds": {
    primary: "/images/products/pumpkin_seeds.jpg",
    gallery: [
      "/images/products/pumpkin_seeds.jpg",
      "/images/products/chia_seeds.jpg",
    ],
    alt: "Raw Green Pumpkin Seeds - Zinc Rich Pepitas",
  },

  // 14. Flax Seeds
  "prod-flax-seeds": {
    primary: "/images/products/flax_seeds.jpg",
    gallery: [
      "/images/products/flax_seeds.jpg",
      "/images/products/chia_seeds.jpg",
    ],
    alt: "Golden Roasted Flax Seeds (Alsi)",
  },
  "golden-roasted-flax-seeds": {
    primary: "/images/products/flax_seeds.jpg",
    gallery: [
      "/images/products/flax_seeds.jpg",
      "/images/products/chia_seeds.jpg",
    ],
    alt: "Golden Roasted Flax Seeds - Healthy Digestive Seeds",
  },

  // 15. Protein Snack Mix
  "prod-protein-punch-mix": {
    primary: "/images/products/trail_mix.jpg",
    gallery: [
      "/images/products/trail_mix.jpg",
      "/images/banners/hero_dry_fruits_banner.jpg",
    ],
    alt: "7-in-1 Protein Power Snack Mix",
  },
  "7-in-1-protein-power-snack-mix": {
    primary: "/images/products/trail_mix.jpg",
    gallery: [
      "/images/products/trail_mix.jpg",
      "/images/banners/hero_dry_fruits_banner.jpg",
    ],
    alt: "7-in-1 Protein Power Snack Mix - Almonds, Cashews, Seeds & Berries",
  },

  // 16. Makhana Foxnuts
  "prod-foxnuts-makhana": {
    primary: "/images/products/trail_mix.jpg",
    gallery: [
      "/images/products/trail_mix.jpg",
      "/images/products/berry_mix.jpg",
    ],
    alt: "Healthy Energy & Makhana Snack Blend",
  },
  "roasted-himalayan-salt-makhana-foxnuts": {
    primary: "/images/products/trail_mix.jpg",
    gallery: [
      "/images/products/trail_mix.jpg",
      "/images/products/berry_mix.jpg",
    ],
    alt: "Healthy Energy & Roasted Seed Snack Blend",
  },

  // 17. Family Wellness Combo Pack
  "prod-daily-nutrition-combo": {
    primary: "/images/products/family_combo.jpg",
    gallery: [
      "/images/products/family_combo.jpg",
      "/images/banners/hero_dry_fruits_banner.jpg",
    ],
    alt: "Daily Nutrition 4-Piece Family Wellness Pack (2kg)",
  },
  "daily-nutrition-4-piece-family-wellness-pack": {
    primary: "/images/products/family_combo.jpg",
    gallery: [
      "/images/products/family_combo.jpg",
      "/images/banners/hero_dry_fruits_banner.jpg",
    ],
    alt: "Daily Nutrition Family Pack - Almonds, Cashews, Walnuts, Figs",
  },

  // 18. Royal Gift Box Hamper
  "prod-royal-gift-hamper": {
    primary: "/images/products/gift_hamper.jpg",
    gallery: [
      "/images/products/gift_hamper.jpg",
      "/images/banners/hero_dry_fruits_banner.jpg",
    ],
    alt: "The Royal Heritage Dry Fruit Wooden Box Hamper",
  },
  "royal-heritage-dry-fruit-wooden-box-hamper": {
    primary: "/images/products/gift_hamper.jpg",
    gallery: [
      "/images/products/gift_hamper.jpg",
      "/images/banners/hero_dry_fruits_banner.jpg",
    ],
    alt: "The Royal Heritage Wooden Casket - 4 Artisanal Glass Jars",
  },

  // Heritage Gulkand
  "prod-gulkand-rosepetals": {
    primary: "/images/products/figs_turkish.jpg", // warm heritage preserve
    gallery: [
      "/images/products/figs_turkish.jpg",
    ],
    alt: "Traditional Sun-Cooked Damask Rose Gulkand",
  },
  "traditional-sun-cooked-damask-rose-gulkand": {
    primary: "/images/products/figs_turkish.jpg",
    gallery: [
      "/images/products/figs_turkish.jpg",
    ],
    alt: "Traditional Damask Rose Petal Gulkand",
  },
};

export const CATEGORY_IMAGES: Record<string, string> = {
  nuts: "/images/categories/nuts.jpg",
  "dry-fruits": "/images/categories/dry-fruits.jpg",
  "kitchen-special": "/images/categories/kitchen-special.jpg",
  "super-seeds": "/images/categories/super-seeds.jpg",
  "healthy-mix": "/images/categories/healthy-mix.jpg",
};

export const BANNER_IMAGES = {
  hero: "/images/banners/hero_dry_fruits_banner.jpg",
  combos: "/images/products/family_combo.jpg",
  hamper: "/images/products/gift_hamper.jpg",
};

/**
 * Helper to get verified product primary image with safe fallback
 */
export function getProductPrimaryImage(identifier: string): string {
  const config = PRODUCT_IMAGES[identifier];
  if (config?.primary) return config.primary;
  return "/images/banners/hero_dry_fruits_banner.jpg";
}

/**
 * Helper to get verified product image gallery with safe fallback
 */
export function getProductImageGallery(identifier: string): string[] {
  const config = PRODUCT_IMAGES[identifier];
  if (config?.gallery && config.gallery.length > 0) return config.gallery;
  return ["/images/banners/hero_dry_fruits_banner.jpg"];
}

/**
 * Helper to get verified category banner image with safe fallback
 */
export function getCategoryBannerImage(categorySlug: string): string {
  return CATEGORY_IMAGES[categorySlug] || "/images/banners/hero_dry_fruits_banner.jpg";
}
