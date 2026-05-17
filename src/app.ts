import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";

import { healthRouter } from "./routes/health";
import { productsRouter } from "./routes/products";

export const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan("combined"));

app.get("/", (_request, response) => {
  response.status(200).json({
    service: "shoplite-product-service",
    message: "ShopLite product service is running"
  });
});

app.use("/health", healthRouter);
app.use("/products", productsRouter);
