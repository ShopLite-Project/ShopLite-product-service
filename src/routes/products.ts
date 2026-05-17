import { Router } from "express";
import { z } from "zod";

import { products } from "../data/products";
import { Product } from "../types/product";

const createProductSchema = z.object({
  id: z.string().min(3),
  name: z.string().min(2),
  description: z.string().min(5),
  price: z.number().positive(),
  currency: z.string().length(3),
  category: z.string().min(2),
  stockStatus: z.enum(["in_stock", "low_stock", "out_of_stock"])
});

export const productsRouter = Router();

productsRouter.get("/", (_request, response) => {
  response.status(200).json({
    count: products.length,
    items: products
  });
});

productsRouter.get("/:id", (request, response) => {
  const product = products.find((item) => item.id === request.params.id);

  if (!product) {
    response.status(404).json({ message: "Product not found" });
    return;
  }

  response.status(200).json(product);
});

productsRouter.post("/", (request, response) => {
  const parsedPayload = createProductSchema.safeParse(request.body);

  if (!parsedPayload.success) {
    response.status(400).json({
      message: "Invalid product payload",
      issues: parsedPayload.error.flatten()
    });
    return;
  }

  const newProduct: Product = parsedPayload.data;
  products.push(newProduct);

  response.status(201).json(newProduct);
});
