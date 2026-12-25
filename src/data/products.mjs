export const products = [
  { id: "lamp", name: "Dusk table lamp", kind: "Lighting", price: 89, was: 110, stock: 34, rating: 4.8, reviews: 214 },
  { id: "mug", name: "Ember mug", kind: "Kitchen", price: 24, stock: 180, rating: 4.6, reviews: 530 },
  { id: "chair", name: "Lagoon chair", kind: "Furniture", price: 245, stock: 12, rating: 4.9, reviews: 98 },
  { id: "headphones", name: "Bloom headphones", kind: "Audio", price: 159, stock: 0, rating: 4.4, reviews: 341 },
  { id: "backpack", name: "Honey backpack", kind: "Travel", price: 118, stock: 57, rating: 4.7, reviews: 176 },
  { id: "watch", name: "Harbour watch", kind: "Wearables", price: 199, was: 230, stock: 21, rating: 4.5, reviews: 120 },
  { id: "plant", name: "Little fern", kind: "Garden", price: 32, stock: 64, rating: 4.8, reviews: 87 },
  { id: "bottle", name: "Night bottle", kind: "Kitchen", price: 29, stock: 143, rating: 4.3, reviews: 265 },
];

export const product = Object.fromEntries(products.map((item) => [item.id, item]));
