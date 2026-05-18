export type ProductCategory =
  | "perfumes"
  | "crystals"
  | "herbal_mixes"
  | "hair_care"
  | "consultation";

export type ProductStatus = "draft" | "active" | "archived";

export type Product = {
  id: string;
  sku: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  category: ProductCategory;
  status: ProductStatus;
  imageUrl: string | null;
  stockStatus: "in_stock" | "low_stock" | "out_of_stock";
  createdAt: string;
  updatedAt: string;
};
