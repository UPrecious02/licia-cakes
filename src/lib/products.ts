// Product catalogue. Kept as plain data so it can move to Sanity later
// without touching the pages: only these getters change.

export type CategoryId = "banana" | "portions" | "chops" | "juice";

export type Option = { label: string; price: number };

export type Product = {
  slug: string;
  name: string;
  category: CategoryId;
  /** Lowest price; shown as "From" when there are several options */
  price: number;
  options?: Option[];
  image: string;
  gallery: string[];
  description: string;
  freshness: string;
  allergens: string;
  notice: string;
};

export const categories: { id: CategoryId; label: string }[] = [
  { id: "banana", label: "Banana bread & cake" },
  { id: "portions", label: "Cake portions" },
  { id: "chops", label: "Small chops" },
  { id: "juice", label: "Fruit juice" },
];

export const products: Product[] = [
  {
    slug: "banana-bread-loaf",
    name: "Banana Bread Loaf",
    category: "banana",
    price: 3800,
    options: [
      { label: "Half loaf", price: 3800 },
      { label: "Full loaf", price: 6500 },
    ],
    image: "/images/banana-bread.jpg",
    gallery: ["/images/banana-bread.jpg", "/images/banana-bread-sliced.jpg", "/images/banana-bread-plate.jpg", "/images/banana-bread-stack.jpg"],
    description:
      "Soft, moist and made with very ripe bananas, brown sugar and a little cinnamon, with a crackly top. Ask for walnuts or chocolate chips and we will fold them in.",
    freshness: "Best within 4 days",
    allergens: "Eggs, wheat, dairy",
    notice: "24 hours",
  },
  {
    slug: "banana-cake",
    name: "Banana Cake",
    category: "banana",
    price: 12000,
    image: "/images/banana-cake.jpg",
    gallery: ["/images/banana-cake.jpg", "/images/banana-bread-plate.jpg"],
    description: "A round banana sponge with a light cream cheese frosting. Sized for 8 to 10 people.",
    freshness: "Best within 3 days, kept cool",
    allergens: "Eggs, wheat, dairy",
    notice: "48 hours",
  },
  {
    slug: "cake-slice",
    name: "Cake Slice",
    category: "portions",
    price: 2500,
    image: "/images/cake-slice.jpg",
    gallery: ["/images/cake-slice.jpg"],
    description: "A generous slice of the day's cake. Vanilla, chocolate or red velvet, depending on the bake.",
    freshness: "Best on the day",
    allergens: "Eggs, wheat, dairy",
    notice: "Same day, while it lasts",
  },
  {
    slug: "cake-portions-box",
    name: "Cake Portions (box of 4)",
    category: "portions",
    price: 9000,
    image: "/images/cake-portions-box.jpg",
    gallery: ["/images/cake-portions-box.jpg"],
    description: "Four mini cakes in one box, each a different flavour. Made for sharing, or not.",
    freshness: "Best within 2 days, kept cool",
    allergens: "Eggs, wheat, dairy",
    notice: "24 hours",
  },
  {
    slug: "mini-cake",
    name: "Mini Cake",
    category: "portions",
    price: 15000,
    image: "/images/heart-cake-box.jpg",
    gallery: ["/images/heart-cake-box.jpg"],
    description: "A small celebration cake for two to four people, decorated with your name or message.",
    freshness: "Best within 2 days, kept cool",
    allergens: "Eggs, wheat, dairy",
    notice: "48 hours",
  },
  {
    slug: "small-chops-pack",
    name: "Small Chops Pack",
    category: "chops",
    price: 7500,
    image: "/images/puff-puff.jpg",
    gallery: ["/images/puff-puff.jpg", "/images/spring-rolls.jpg", "/images/samosa.jpg"],
    description: "Puff-puff, samosa, spring rolls and peppered chicken, packed for one to two people.",
    freshness: "Best eaten warm, on the day",
    allergens: "Wheat, eggs",
    notice: "24 hours",
  },
  {
    slug: "small-chops-party-pack",
    name: "Small Chops Party Pack",
    category: "chops",
    price: 35000,
    image: "/images/small-chops-platter.jpg",
    gallery: ["/images/small-chops-platter.jpg", "/images/spring-rolls.jpg"],
    description: "A full tray of small chops for about 10 guests. For bigger events, send a custom request.",
    freshness: "Best eaten warm, on the day",
    allergens: "Wheat, eggs",
    notice: "48 hours",
  },
  {
    slug: "fruit-juice",
    name: "Fruit Juice (bottle)",
    category: "juice",
    price: 2500,
    image: "/images/juice-fruit.jpg",
    gallery: ["/images/juice-fruit.jpg", "/images/juice-bottles.jpg"],
    description: "Freshly squeezed, no added sugar. Pineapple, orange or a mixed fruit blend.",
    freshness: "Keep chilled, best within 3 days",
    allergens: "None",
    notice: "Same day",
  },
  {
    slug: "juice-bundle",
    name: "Juice Bundle (pack of 6)",
    category: "juice",
    price: 13500,
    image: "/images/juice-bottles.jpg",
    gallery: ["/images/juice-bottles.jpg", "/images/juice-fruit.jpg"],
    description: "Six bottles, mix and match flavours. Good for the office fridge or a small party.",
    freshness: "Keep chilled, best within 3 days",
    allergens: "None",
    notice: "24 hours",
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(id: CategoryId) {
  return products.filter((p) => p.category === id);
}

export const featuredSlugs = ["banana-bread-loaf", "cake-portions-box", "small-chops-pack", "fruit-juice"];
