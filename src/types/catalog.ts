export type ProductCategory =
  | "Audio"
  | "Lighting"
  | "Input"
  | "Measurement"
  | "Organization";

export type MaterialFinish =
  | "Anodized Aluminum"
  | "Bead-Blasted Steel"
  | "Matte Brass"
  | "Carbon Composite"
  | "Molded Polymer";

export type SortOption = "sku" | "price_asc" | "price_desc" | "weight_asc";

export type IllustrationType =
  | "interface"
  | "monitor"
  | "lamp"
  | "keyboard"
  | "knob"
  | "caliper"
  | "scale"
  | "tray"
  | "stand"
  | "panel";

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: ProductCategory;
  material: MaterialFinish;
  priceInr: number;
  weightGrams: number;
  dimensionsMm: string;
  inStock: boolean;
  leadTimeDays: number;
  summary: string;
  specs: Array<{ label: string; value: string }>;
  illustration: IllustrationType;
  swatchHex: string;
}
