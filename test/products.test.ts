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
    expect(response.body.count).toBeGreaterThanOrEqual(3);
    expect(Array.isArray(response.body.items)).toBe(true);
  });

  it("returns 404 for unknown product", async () => {
    const response = await request(app).get("/products/does-not-exist");

    expect(response.status).toBe(404);
  });

  it("creates a new product", async () => {
    const response = await request(app).post("/products").send({
      id: "prd-004",
      name: "Laptop Stand",
      description: "Adjustable aluminum laptop stand.",
      price: 39.99,
      currency: "USD",
      category: "workspace",
      stockStatus: "in_stock"
    });

    expect(response.status).toBe(201);
    expect(response.body.id).toBe("prd-004");
  });
});
