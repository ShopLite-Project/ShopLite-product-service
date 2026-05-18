import { Router } from "express";
import { z } from "zod";

import { products } from "../data/products";
import { Product } from "../types/product";

const productCategorySchema = z.enum([
  "perfumes",
  "crystals",
  "herbal_mixes",
  "hair_care",
  "consultation"
]);

const productStatusSchema = z.enum(["draft", "active", "archived"]);

const createProductSchema = z.object({
  id: z.string().min(3),
  sku: z.string().min(3),
  name: z.string().min(2),
  description: z.string().min(5),
  price: z.number().positive().multipleOf(0.01),
  currency: z.string().length(3).transform((value) => value.toUpperCase()),
  category: productCategorySchema,
  status: productStatusSchema.default("active"),
  imageUrl: z.string().url().nullable(),
  stockStatus: z.enum(["in_stock", "low_stock", "out_of_stock"])
});

const updateProductSchema = z
  .object({
    name: z.string().min(2).optional(),
    description: z.string().min(5).optional(),
    price: z.number().positive().multipleOf(0.01).optional(),
    currency: z.string().length(3).transform((value) => value.toUpperCase()).optional(),
    category: productCategorySchema.optional(),
    status: productStatusSchema.optional(),
    imageUrl: z.string().url().nullable().optional(),
    stockStatus: z.enum(["in_stock", "low_stock", "out_of_stock"]).optional()
  })
  .refine((payload) => Object.keys(payload).length > 0, {
    message: "At least one update field is required"
  });

export const productsRouter = Router();

productsRouter.get("/", (request, response) => {
  const category = request.query.category;
  const status = request.query.status;

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      typeof category !== "string" || product.category === category;
    const matchesStatus = typeof status !== "string" || product.status === status;

    return matchesCategory && matchesStatus;
  });

  response.status(200).json({
    data: filteredProducts,
    meta: {
      count: filteredProducts.length
    }
  });
});

productsRouter.get("/:id", (request, response) => {
  const product = products.find((item) => item.id === request.params.id);

  if (!product) {
    response.status(404).json({ error: "Product not found" });
    return;
  }

  response.status(200).json({ data: product });
});

productsRouter.post("/", (request, response) => {
  const parsedPayload = createProductSchema.safeParse(request.body);

  if (!parsedPayload.success) {
    response.status(400).json({
      error: "Invalid product payload",
      issues: parsedPayload.error.flatten()
    });
    return;
  }

  const payload = parsedPayload.data;

  if (products.some((product) => product.id === payload.id)) {
    response.status(409).json({ error: "Product with this id already exists" });
    return;
  }

  if (products.some((product) => product.sku === payload.sku)) {
    response.status(409).json({ error: "Product with this sku already exists" });
    return;
  }

  const now = new Date().toISOString();

  const newProduct: Product = {
    ...payload,
    createdAt: now,
    updatedAt: now
  };

  products.push(newProduct);

  response.status(201).json({ data: newProduct });
});

productsRouter.patch("/:id", (request, response) => {
  const parsedPayload = updateProductSchema.safeParse(request.body);

  if (!parsedPayload.success) {
    response.status(400).json({
      error: "Invalid product update payload",
      issues: parsedPayload.error.flatten()
    });
    return;
  }

  const product = products.find((item) => item.id === request.params.id);

  if (!product) {
    response.status(404).json({ error: "Product not found" });
    return;
  }

  Object.assign(product, parsedPayload.data);
  product.updatedAt = new Date().toISOString();

  response.status(200).json({ data: product });
});
