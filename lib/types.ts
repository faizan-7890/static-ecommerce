export type Category = "vinyl" | "audio" | "accessories";

export type Product = {
  slug: string;
  catalogNo: string; // e.g. SH-001
  title: string;
  artistOrBrand: string;
  category: Category;
  price: number; // in rupees
  year?: number;
  format?: string; // "12\" LP", "Turntable", "Cartridge", etc.
  description: string;
  specs: { label: string; value: string }[];
  tracklist?: { no: number; title: string; duration: string }[];
  palette: [string, string]; // two hex tones used to generate cover art
  featured?: boolean;
  stock: number;
};

export type CartLine = {
  slug: string;
  qty: number;
};

export type Order = {
  id: string;
  placedAt: string;
  lines: { product: Product; qty: number }[];
  subtotal: number;
  shipping: number;
  total: number;
  customer: {
    name: string;
    email: string;
    address: string;
    city: string;
    pin: string;
  };
};
