// Product catalogue. Kept as plain data so it can move to Sanity later
// without touching the pages: only these getters change.

export type CategoryId = "cakes" | "yoghurt" | "chinchin" | "chops";

export type Option = { label: string; price: number };

/** One item in a build-your-own platter, priced per piece */
export type PlatterItem = { name: string; price: number; unit?: string };

export type Product = {
  slug: string;
  name: string;
  category: CategoryId;
  /** Lowest price; shown as "From" when options have different prices */
  price: number;
  /** Heading above the option buttons, e.g. "Size" or "Flavour" */
  optionsLabel?: string;
  options?: Option[];
  /** When set, the product page shows the platter builder instead of options */
  platter?: PlatterItem[];
  image: string;
  gallery: string[];
  description: string;
  freshness: string;
  allergens: string;
  /** Shown under the order button */
  notice: string;
};

export const categories: { id: CategoryId; label: string }[] = [
  { id: "cakes", label: "Banana bread & parfaits" },
  { id: "yoghurt", label: "Yoghurt" },
  { id: "chinchin", label: "Chin chin" },
  { id: "chops", label: "Small chops" },
];

export const products: Product[] = [
  {
    slug: "banana-bread",
    name: "Banana Bread",
    category: "cakes",
    price: 2000,
    optionsLabel: "Pack",
    options: [
      { label: "A piece", price: 2000 },
      { label: "Pack of 4", price: 7500 },
    ],
    image: "/images/products/banana-bread-trays.jpg",
    gallery: ["/images/products/banana-bread-trays.jpg", "/images/products/banana-bread-pack.jpg"],
    description:
      "Soft, moist mini loaves made with ripe bananas, topped with chocolate chips, toasted coconut, Biscoff or candied fruit. Get one, or a mixed pack of four.",
    freshness: "Best within 4 days",
    allergens: "Eggs, wheat, dairy",
    notice: "Order at least 24 hours ahead.",
  },
  {
    slug: "cake-parfait",
    name: "Cake Parfait",
    category: "cakes",
    price: 4000,
    image: "/images/products/cake-parfait.jpg",
    gallery: ["/images/products/cake-parfait.jpg"],
    description: "Layers of soft cake, whipped cream and sauce in a sealed tub. Red velvet, chocolate and more, depending on the day.",
    freshness: "Keep chilled, best within 2 days",
    allergens: "Eggs, wheat, dairy",
    notice: "Order at least 24 hours ahead.",
  },
  {
    slug: "yoghurt",
    name: "Yoghurt (50cl)",
    category: "yoghurt",
    price: 3500,
    optionsLabel: "Flavour",
    options: [
      { label: "Vanilla", price: 3500 },
      { label: "Strawberry", price: 3500 },
      { label: "Banana", price: 3500 },
    ],
    image: "/images/products/yoghurt-strawberry.jpg",
    gallery: ["/images/products/yoghurt-strawberry.jpg", "/images/products/yoghurt-vanilla.jpg"],
    description: "Creamy, freshly made yoghurt with no preservatives, in a 50cl bottle. Vanilla, strawberry or banana.",
    freshness: "Keep refrigerated",
    allergens: "Milk",
    notice: "Available same day, while it lasts.",
  },
  {
    slug: "milky-chin-chin",
    name: "Milky Chin Chin",
    category: "chinchin",
    price: 2500,
    optionsLabel: "Size",
    options: [
      { label: "Mini pouch", price: 2500 },
      { label: "Midi pouch", price: 4000 },
      { label: "1 litre jar", price: 6000 },
      { label: "1.5 litre jar", price: 9000 },
    ],
    image: "/images/products/chin-chin.jpg",
    gallery: ["/images/products/chin-chin.jpg"],
    description: "Crunchy, milky chin chin in a resealable pouch or a jar for the house.",
    freshness: "Keep sealed in a cool, dry place",
    allergens: "Wheat, milk, eggs",
    notice: "Order at least 24 hours ahead.",
  },
  {
    slug: "small-chops-platter",
    name: "Small Chops Platter",
    category: "chops",
    price: 150,
    platter: [
      { name: "Puff-puff", price: 150 },
      { name: "Vegetable spring roll", price: 500 },
      { name: "Sausage", price: 500 },
      { name: "Beef samosa", price: 700 },
      { name: "Chicken", price: 2500 },
      { name: "Turkey cut", price: 3000 },
      { name: "Turkey", price: 5000 },
    ],
    image: "/images/products/small-chops-box.jpg",
    gallery: ["/images/products/small-chops-box.jpg", "/images/products/small-chops-bowl.jpg"],
    description: "Build your own platter: pick how many of each and we'll pack it fresh. Good for one person or a whole party.",
    freshness: "Best eaten warm, on the day",
    allergens: "Wheat, eggs",
    notice: "Order at least 24 hours ahead.",
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(id: CategoryId) {
  return products.filter((p) => p.category === id);
}

/** "From" only when the options really have different prices */
export function hasPriceRange(p: Product) {
  return new Set((p.options ?? []).map((o) => o.price)).size > 1;
}

export const featuredSlugs = ["banana-bread", "cake-parfait", "yoghurt", "small-chops-platter"];
