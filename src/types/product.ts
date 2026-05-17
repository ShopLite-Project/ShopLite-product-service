export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  category: string;
  stockStatus: "in_stock" | "low_stock" | "out_of_stock";
};
