export const PRODUCTS = [
  { id: 1, name: "Wireless Headphones", category: "Electronics", price: 79, icon: "🎧" },
  { id: 2, name: "Smart Watch", category: "Electronics", price: 149, icon: "⌚" },
  { id: 3, name: "Bluetooth Speaker", category: "Electronics", price: 45, icon: "🔊" },
  { id: 4, name: "Classic T-Shirt", category: "Clothing", price: 19, icon: "👕" },
  { id: 5, name: "Denim Jacket", category: "Clothing", price: 64, icon: "🧥" },
  { id: 6, name: "Running Shoes", category: "Clothing", price: 89, icon: "👟" },
  { id: 7, name: "Ceramic Mug Set", category: "Home", price: 24, icon: "☕" },
  { id: 8, name: "Table Lamp", category: "Home", price: 39, icon: "💡" },
  { id: 9, name: "Cozy Blanket", category: "Home", price: 34, icon: "🛋️" },
  { id: 10, name: "JavaScript Handbook", category: "Books", price: 28, icon: "📘" },
  { id: 11, name: "Design Patterns", category: "Books", price: 42, icon: "📗" },
  { id: 12, name: "Notebook Pack", category: "Books", price: 12, icon: "📓" },
];

export const CATEGORIES = ["All", ...new Set(PRODUCTS.map((p) => p.category))];
export const MAX_PRICE = Math.max(...PRODUCTS.map((p) => p.price));
export const money = (n) => "$" + n.toFixed(2);
