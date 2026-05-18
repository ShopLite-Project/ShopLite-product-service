import request from "supertest";

import { app } from "../src/app";

describe("ShopLite product service", () => {
  it("returns service health", async () => {
    const response = await request(app).get("/health");

    expect(response.status).toBe(200);
    expect(response.body.status).toBe("ok");
  });

  it("returns seeded products", async () => {
    const response = await request(app).get("/products");

    expect(response.status).toBe(200);
    expect(response.body.meta.count).toBeGreaterThanOrEqual(5);
    expect(Array.isArray(response.body.data)).toBe(true);
  });

  it("returns 404 for unknown product", async () => {
    const response = await request(app).get("/products/does-not-exist");

    expect(response.status).toBe(404);
  });

  it("creates a new product", async () => {
    const response = await request(app).post("/products").send({
      id: "prd-006",
      sku: "PRF-MUSK-006",
      name: "Velvet Musk Perfume Oil",
      description: "Soft musk perfume oil with warm vanilla and amber notes.",
      price: 39.99,
      currency: "USD",
      category: "perfumes",
      status: "active",
      imageUrl: "https://example.com/images/velvet-musk-perfume-oil.jpg",
      stockStatus: "in_stock"
    });

    expect(response.status).toBe(201);
    expect(response.body.data.id).toBe("prd-006");
    expect(response.body.data.category).toBe("perfumes");
  });

  it("filters products by category", async () => {
    const response = await request(app).get("/products?category=consultation");

    expect(response.status).toBe(200);
    expect(response.body.meta.count).toBe(1);
    expect(response.body.data[0].category).toBe("consultation");
  });

  it("updates a product", async () => {
    const response = await request(app).patch("/products/prd-001").send({
      stockStatus: "low_stock",
      status: "active"
    });

    expect(response.status).toBe(200);
    expect(response.body.data.id).toBe("prd-001");
    expect(response.body.data.stockStatus).toBe("low_stock");
  });
});
