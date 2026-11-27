export type CategoryId =
  | "wraps"
  | "bowls"
  | "salads"
  | "fries"
  | "sweets"
  | "drinks";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  calories?: number;
  image: string;
  category: CategoryId;
  tags?: ("signature" | "spicy" | "new" | "popular" | "veggie")[];
  variants?: string[];
};

export const categories = [
  { id: "wraps", name: "Wraps", emoji: "🌯" },
  { id: "bowls", name: "Bowls", emoji: "🥣" },
  { id: "salads", name: "Salads", emoji: "🥗" },
  { id: "fries", name: "Fries", emoji: "🍟" },
  { id: "sweets", name: "Sweets", emoji: "🍫" },
  { id: "drinks", name: "Drinks", emoji: "🥤" },
] as const;

// ⚠️ SAVE YOUR UPLOADED IMAGES TO /public/images/ WITH THESE NAMES
const IMG = {
  shawarmaWrap: "/images/chicken-shawarma-wrap.jpg", // Use image #9 or #4
  shawarmaBowl: "/images/chicken-shawarma-bowl.jpg", // Use image #7 or #8
  chickenSalad: "/images/chicken-salad.jpg",         // Use image #4 (top left)
  loadedFries: "/images/loaded-fries.jpg",           // Use image #5
  regularFries: "/images/regular-fries.jpg",         // Use image #6
  miniChurros: "/images/mini-churros.jpg",           // Use image #3 (left)
  loadedChurros: "/images/loaded-churros.jpg",       // Use image #8 (the churro box)
  softDrinks: "/images/soft-drinks.jpg",             // Use image #3 (right)
};

export const heroImages = {
  cooking: "/images/chicken-shawarma-wrap.jpg", // Slider "before" image
  plated: "/images/chicken-shawarma-bowl.jpg",  // Slider "after" image
  video: "/videos/kiks-wave-hero.mp4",          // ⚠️ DROP YOUR VIDEO HERE
};

export const menu: MenuItem[] = [
  { 
    id: "chicken-shawarma-wrap", 
    name: "Chicken Shawarma Wrap", 
    description: "Grilled shawarma chicken, crisp lettuce, tomato & garlic sauce in a toasted wrap.", 
    price: 11.99, 
    image: IMG.shawarmaWrap, 
    category: "wraps", 
    tags: ["signature", "popular"] 
  },
  { 
    id: "chicken-shawarma-bowl", 
    name: "Chicken Shawarma Bowl", 
    description: "Shawarma chicken over yellow rice with fresh salad, pickles & garlic sauce.", 
    price: 13.99, 
    image: IMG.shawarmaBowl, 
    category: "bowls", 
    tags: ["signature"] 
  },
  { 
    id: "kiks-special-chicken-salad", 
    name: "Kiks Special Chicken Salad", 
    description: "Grilled chicken on romaine with tomato, cucumber, red onion & house dressing.", 
    price: 10.99, 
    image: IMG.chickenSalad, 
    category: "salads", 
    tags: ["popular"] 
  },
  { 
    id: "loaded-fries", 
    name: "Loaded Fries", 
    description: "Crispy fries loaded with shawarma chicken, garlic sauce & fresh parsley.", 
    price: 8.99, 
    image: IMG.loadedFries, 
    category: "fries", 
    tags: ["popular"] 
  },
  { 
    id: "regular-fries", 
    name: "Regular Fries", 
    description: "Golden, crispy & perfectly seasoned.", 
    price: 4.99, 
    image: IMG.regularFries, 
    category: "fries" 
  },
  { 
    id: "mini-churros", 
    name: "Mini Churros", 
    description: "Bite-sized churros drizzled with rich chocolate sauce.", 
    price: 6.99, 
    image: IMG.miniChurros, 
    category: "sweets" 
  },
  { 
    id: "loaded-churros", 
    name: "Loaded Churros", 
    description: "Churros topped with fresh strawberries, chocolate drizzle, and crumbles.", 
    price: 8.99, 
    image: IMG.loadedChurros, 
    category: "sweets", 
    tags: ["signature"] 
  },
  { 
    id: "soft-drinks", 
    name: "Soft Drinks", 
    description: "Assorted iced beverages to cool you down.", 
    price: 2.99, 
    image: IMG.softDrinks, 
    category: "drinks" 
  },
];

export const topSellers = [
  menu.find((m) => m.id === "chicken-shawarma-wrap")!,
  menu.find((m) => m.id === "chicken-shawarma-bowl")!,
  menu.find((m) => m.id === "loaded-fries")!,
  menu.find((m) => m.id === "loaded-churros")!,
];