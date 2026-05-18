import { Product } from "../types/product";

export const products: Product[] = [
  {
    id: "prd-001",
    sku: "PRF-ROSE-001",
    name: "Rose Oud Perfume Oil",
    description: "Layered perfume oil with rose, oud, and warm amber notes.",
    price: 29.99,
    currency: "USD",
    category: "perfumes",
    status: "active",
    imageUrl: "https://example.com/images/rose-oud-perfume-oil.jpg",
    stockStatus: "in_stock"
    ,
    createdAt: "2026-05-15T09:00:00.000Z",
    updatedAt: "2026-05-15T09:00:00.000Z"
  },
  {
    id: "prd-002",
    sku: "CRY-CITR-002",
    name: "Citrine Abundance Crystal Set",
    description: "Curated citrine crystal set for altar, gifting, or decor use.",
    price: 79.99,
    currency: "USD",
    category: "crystals",
    status: "active",
    imageUrl: "https://example.com/images/citrine-abundance-crystal-set.jpg",
    stockStatus: "low_stock"
    ,
    createdAt: "2026-05-15T09:05:00.000Z",
    updatedAt: "2026-05-15T09:05:00.000Z"
  },
  {
    id: "prd-003",
    sku: "HER-CLEAN-003",
    name: "Daily Balance Herbal Mix",
    description: "Loose herbal blend prepared for daily wellness tea rituals.",
    price: 49.99,
    currency: "USD",
    category: "herbal_mixes",
    status: "active",
    imageUrl: "https://example.com/images/daily-balance-herbal-mix.jpg",
    stockStatus: "in_stock",
    createdAt: "2026-05-15T09:10:00.000Z",
    updatedAt: "2026-05-15T09:10:00.000Z"
  },
  {
    id: "prd-004",
    sku: "HAIR-HYDR-004",
    name: "Scalp Revival Hair Butter",
    description: "Moisturizing hair butter designed for scalp care and twist styling.",
    price: 24.99,
    currency: "USD",
    category: "hair_care",
    status: "active",
    imageUrl: "https://example.com/images/scalp-revival-hair-butter.jpg",
    stockStatus: "in_stock",
    createdAt: "2026-05-15T09:15:00.000Z",
    updatedAt: "2026-05-15T09:15:00.000Z"
  },
  {
    id: "prd-005",
    sku: "CONS-INTAKE-005",
    name: "Personal Wellness Consultation",
    description: "Booked consultation session for guided product and ritual recommendations.",
    price: 60,
    currency: "USD",
    category: "consultation",
    status: "active",
    imageUrl: null,
    stockStatus: "out_of_stock",
    createdAt: "2026-05-15T09:20:00.000Z",
    updatedAt: "2026-05-15T09:20:00.000Z"
  }
];
