import type { Product } from "@/lib/types";

// TODO(owner): confirm prices, pack weights, protein and allergens.
// Drop real photos in /public/images/products/<handle>-1.webp etc. and add them to `images`.
const inr = (amount: number) => ({ amount, currencyCode: "INR" as const });
// Net weight from the pack label. TODO(owner): confirm protein per pack.
const pack = { weight: "450g (3 × 150g)", pieces: "Boneless chicken pieces", protein: "30g+" };
const photo = (file: string, alt: string) => ({ url: `/images/products/${file}.webp`, alt, width: 800, height: 1000 });
// The same pack is used for every flavour, so its front and back go at the end of each gallery.
const packShots = [
  { url: "/images/products/pack-front.webp", alt: "Ready to Feast marinated chicken pack, front", width: 720, height: 900 },
  { url: "/images/products/pack-back.webp", alt: "Ready to Feast pack back with cooking and storage instructions", width: 720, height: 900 },
];

export const products: Product[] = [
  {
    handle: "classic-smoke-tandoori",
    title: "Classic Smoke Tandoori",
    tagline: "Bold, smoky and intensely aromatic.",
    description:
      "The tandoori you grew up with, minus the tandoor. Freshly ground spices, mustard oil and smoked paprika worked deep into tender boneless chicken, so you get that charred, smoky hit straight off the pan.",
    price: inr(249),
    images: [
      photo("classic-smoke-tandoori-raw-v1", "Classic Smoke Tandoori marinated chicken, ready to cook"),
      photo("classic-smoke-tandoori-1-v2", "Classic Smoke Tandoori marinated chicken, grilled (serving suggestion)"),
      photo("classic-smoke-tandoori-2-v2", "Classic Smoke Tandoori chicken on a cast-iron board (serving suggestion)"),
      ...packShots,
    ],
    tags: ["indian", "smoky", "bestseller"],
    color: "#D9541E",
    colorText: "#FFFFFF",
    colorName: "Dark orange",
    profile: "Bold, smoky and intensely aromatic. Freshly ground spices, mustard oil and smoked paprika.",
    pairings: ["Mint yogurt dip", "Onion rings", "Toasted naan", "Quinoa"],
    spice: 2,
    pack,
    allergens: "Contains dairy and mustard.",
    available: true,
  },
  {
    handle: "caramelised-onion",
    title: "Caramelised Onion",
    tagline: "Rich, savoury and subtly sweet.",
    description:
      "A steakhouse feel at home. Slow-cooked onions and cracked black pepper give a deep, savoury-sweet crust that turns any weeknight plate into something special.",
    price: inr(249),
    images: [
      photo("caramelised-onion-raw-v1", "Caramelised Onion marinated chicken, ready to cook"),
      photo("caramelised-onion-1-v2", "Caramelised Onion marinated chicken, grilled (serving suggestion)"), ...packShots],
    tags: ["continental", "umami"],
    color: "#7A4A2A",
    colorText: "#FFFFFF",
    colorName: "Brown, umami",
    profile: "Rich, savoury and subtly sweet. Slow-cooked onions and black pepper for a steakhouse feel.",
    pairings: ["Roasted garlic mash", "Sautéed veggies", "Sourdough sandwich"],
    spice: 1,
    pack,
    allergens: "May contain traces of dairy.",
    available: true,
  },
  {
    handle: "butter-garlic",
    title: "Butter Garlic",
    tagline: "Creamy, comforting, full of garlic.",
    description:
      "Comfort food that still hits your macros. Roasted garlic and herbs, balanced with fresh parsley, for a creamy, buttery bite that kids and gym-goers both love.",
    price: inr(249),
    images: [
      photo("butter-garlic-raw-v1", "Butter Garlic marinated chicken, ready to cook"),
      photo("butter-garlic-1-v2", "Butter Garlic marinated chicken, grilled (serving suggestion)"), ...packShots],
    tags: ["continental", "mild"],
    color: "#EFE6CF",
    colorText: "#3A2A12",
    colorName: "Ivory, rich white",
    profile: "Creamy, comforting and full of roasted garlic and herbs, balanced with fresh parsley.",
    pairings: ["Whole-wheat pasta", "Steamed broccoli", "Warm rice bowls"],
    spice: 0,
    pack,
    allergens: "Contains dairy.",
    available: true,
  },
  {
    handle: "pesto",
    title: "Pesto",
    tagline: "Earthy, aromatic and fresh.",
    description:
      "A Mediterranean classic. Crushed basil, toasted pine nuts, olive oil and sharp parmesan notes, made for salads, bowls and anything summery.",
    price: inr(249),
    images: [
      photo("pesto-raw-v1", "Pesto marinated chicken, ready to cook"),
      photo("pesto-1-v2", "Pesto marinated chicken, grilled (serving suggestion)"), ...packShots],
    tags: ["continental", "herby"],
    color: "#3E8A3A",
    colorText: "#FFFFFF",
    colorName: "Vibrant green",
    profile: "Earthy, aromatic and fresh. Crushed basil, toasted pine nuts, olive oil and sharp parmesan notes.",
    pairings: ["Cherry tomatoes", "Zucchini noodles", "Mediterranean salad"],
    spice: 0,
    pack,
    allergens: "Contains dairy and tree nuts (pine nuts).",
    available: true,
  },
  {
    handle: "maharashtrian-thecha",
    title: "Maharashtrian Thecha",
    tagline: "Spicy, nutty and fiery.",
    description:
      "Straight from a Maharashtrian kitchen. Coarse green chillies, roasted garlic and a hint of roasted peanuts — fiery, rustic and seriously addictive.",
    price: inr(249),
    images: [
      photo("maharashtrian-thecha-raw-v1", "Maharashtrian Thecha marinated chicken, ready to cook"),
      photo("maharashtrian-thecha-1-v2", "Maharashtrian Thecha marinated chicken, grilled (serving suggestion)"), ...packShots],
    tags: ["indian", "spicy", "regional"],
    color: "#8DBF4A",
    colorText: "#1E2A10",
    colorName: "Light green",
    profile: "Spicy, nutty and fiery. Coarse green chillies, roasted garlic and a hint of roasted peanuts.",
    pairings: ["Bhakri", "Multigrain roti", "Cool cucumber salad"],
    spice: 3,
    pack,
    allergens: "Contains peanuts.",
    available: true,
  },
  {
    handle: "andhra-style-65",
    title: "Andhra Style 65",
    tagline: "Tangy, spicy and zesty.",
    description:
      "The legendary 65, Andhra-style. Curry leaves, crushed red chillies and mustard seeds bring the tang and the heat — great as a meal or a high-protein starter.",
    price: inr(249),
    images: [
      photo("andhra-style-65-raw-v1", "Andhra Style 65 marinated chicken, ready to cook"),
      photo("andhra-style-65-1-v2", "Andhra Style 65 marinated chicken, grilled (serving suggestion)"), ...packShots],
    tags: ["indian", "spicy", "regional", "bestseller"],
    color: "#A3162B",
    colorText: "#FFFFFF",
    colorName: "Deep crimson",
    profile: "Tangy, spicy and zesty. Curry leaves, crushed red chillies and mustard seeds.",
    pairings: ["Steamed basmati", "Curd rice", "As a protein starter"],
    spice: 3,
    pack,
    allergens: "Contains mustard.",
    available: true,
  },
  {
    handle: "dahi-n-kaali-mirch",
    title: "Dahi n Kaali Mirch",
    tagline: "Smooth, velvety, subtly pungent.",
    description:
      "Gentle but full of character. Thick yogurt, cracked black peppercorns and green cardamom make a velvety marinade that keeps every bite soft and juicy.",
    price: inr(249),
    images: [
      photo("dahi-n-kaali-mirch-raw-v1", "Dahi n Kaali Mirch marinated chicken, ready to cook"),
      photo("dahi-n-kaali-mirch-1-v2", "Dahi n Kaali Mirch marinated chicken, grilled (serving suggestion)"), ...packShots],
    tags: ["indian", "mild"],
    color: "#F4F1EA",
    colorText: "#1E1B18",
    colorName: "White with black pepper",
    profile: "Smooth, velvety and subtly pungent. Thick yogurt, cracked black peppercorns and green cardamom.",
    pairings: ["Roomali roti", "Jasmine rice", "Salad wraps"],
    spice: 1,
    pack,
    allergens: "Contains dairy.",
    available: true,
  },
];
