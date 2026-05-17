import { Product } from "../types/product";

export const products: Product[] = [
  {
    id: "prd-001",
    name: "Wireless Mouse",
    description: "Ergonomic wireless mouse with silent-click buttons.",
    price: 29.99,
    currency: "USD",
    category: "accessories",
    stockStatus: "in_stock"
  },
  {
    id: "prd-002",
    name: "Mechanical Keyboard",
    description: "Compact mechanical keyboard with hot-swappable switches.",
    price: 79.99,
    currency: "USD",
    category: "accessories",
    stockStatus: "low_stock"
  },
  {
    id: "prd-003",
    name: "USB-C Hub",
    description: "Seven-port USB-C hub for laptops and tablets.",
    price: 49.99,
    currency: "USD",
    category: "connectivity",
    stockStatus: "in_stock"
  }
];
